/* The page grid in perspective: a rubber sheet that masses can sink. Shared by the
 * canvas scenes (VaultWell, PeerLink), which only provide the relief and paint
 * what happens on top. World axes: x to the right, z towards the viewer, y down. */

export type Point = [number, number];

export interface Scene {
	/** Drop of the sheet at (x, z), without the pointer dent. */
	relief(x: number, z: number): number;
	/** Deepest expected drop: the reference for how strong the lines get. */
	depth(): number;
	resize?(): void;
	paint(dt: number): void;
}

const TILT = 0.5;
const COS = Math.cos(TILT);
const SIN = Math.sin(TILT);

export const PLAIN = '#f67400'; // Breeze orange: still readable
export const BLUE = '#1b6ca8';
export const PALE = '#eff7ff';
export const CIPHER = 'hQIMA7xK9fPq2vRtB4mZsW8eYdLc0NjUaG';
export const SHIELD = new Path2D('M64 22 98 36v26c0 22-16 37-34 45-18-8-34-23-34-45V36Z');
export const KEYHOLE = new Path2D('M64 43a13 13 0 0 0-7 24v16h14V67a13 13 0 0 0-7-24Z');
export const LOCK = new Path2D('M5 10.5h14v10H5ZM8 10.5V7a4 4 0 0 1 8 0v3.5');

// 24px stroke icons, in the style of Icon.astro.
export const ICONS: Record<string, Path2D> = {
	login: new Path2D('M16 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM4.5 20.5c.8-4 3.8-6 7.5-6s6.7 2 7.5 6'),
	wifi: new Path2D('M3 9.5a13 13 0 0 1 18 0M6.5 13.3a8 8 0 0 1 11 0M10 17a3 3 0 0 1 4 0M12 20v.1'),
	card: new Path2D('M3 6h18v12H3ZM3 10h18M6.5 14.5h4'),
	code: new Path2D('M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM12 7v5l3.5 2'),
	note: new Path2D('M5 3.5h9l5 5v12H5ZM14 3.5v5h5M8.5 13h7M8.5 16.5h5'),
	key: new Path2D('M12 16a4 4 0 1 1-8 0 4 4 0 0 1 8 0ZM11 13 20 4m-3 0h3v3m-6 1 2 2'),
};

export const clamp = (v: number) => Math.max(0, Math.min(1, v));
export const smooth = (v: number) => clamp(v) ** 2 * (3 - 2 * clamp(v));

export class Sheet {
	W = 0;
	H = 0;
	rem = 16;
	/** Seconds of animation shown so far; stops while paused or off screen. */
	clock = 0;
	playing: boolean;
	/** Height of the flat sheet's middle line, as a share of the canvas. */
	horizonY = 0.27;
	readonly colors = { brand: '', accent: '', bg: '', text: '', surface: '', edge: '', mono: '' };
	readonly reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
	readonly canvas: HTMLCanvasElement;
	readonly ctx: CanvasRenderingContext2D;
	private readonly toggle: HTMLButtonElement;
	private readonly dent = { x: 0, z: 0, tx: 0, tz: 0, pull: 0, target: 0 };
	private scene!: Scene;
	private last = 0;
	private raf = 0;
	private visible = false;

	/** `root` holds a [data-sheet-canvas] and a [data-sheet-toggle] play/pause button. */
	constructor(private readonly root: HTMLElement) {
		this.canvas = root.querySelector<HTMLCanvasElement>('[data-sheet-canvas]')!;
		this.toggle = root.querySelector<HTMLButtonElement>('[data-sheet-toggle]')!;
		this.ctx = this.canvas.getContext('2d')!;
		this.playing = !this.reduceMotion.matches;
	}

	mount(scene: Scene) {
		this.scene = scene;
		const { canvas, dent } = this;
		canvas.addEventListener('pointermove', (event) => {
			if (event.pointerType === 'touch') return;
			const rect = canvas.getBoundingClientRect();
			[dent.tx, dent.tz] = this.unproject(event.clientX - rect.left, event.clientY - rect.top);
			if (dent.pull < 0.01) {
				dent.x = dent.tx;
				dent.z = dent.tz;
			}
			dent.target = 1;
		});
		canvas.addEventListener('pointerleave', () => {
			dent.target = 0;
		});
		this.toggle.addEventListener('click', () => {
			this.playing = !this.playing;
			this.sync();
		});
		this.reduceMotion.addEventListener('change', () => {
			this.playing = !this.reduceMotion.matches;
			this.sync();
		});
		const repaint = () => {
			this.readColors();
			this.draw();
		};
		new MutationObserver(repaint).observe(document.documentElement, {
			attributes: true,
			attributeFilter: ['data-theme'],
		});
		window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', repaint);
		new ResizeObserver(() => {
			this.resize();
			this.draw();
		}).observe(canvas);
		new IntersectionObserver(([entry]) => {
			this.visible = entry.isIntersecting;
			this.sync();
		}).observe(this.root);

		this.readColors();
		this.resize();
		this.sync();
	}

	draw(dt = 0) {
		if (!this.W || !this.H) return;
		this.ctx.clearRect(0, 0, this.W, this.H);
		this.scene.paint(dt);
	}

	drop = (x: number, z: number) => {
		const { dent, H } = this;
		let value = this.scene.relief(x, z);
		if (dent.pull > 0.005) {
			const d = Math.hypot(x - dent.x, z - dent.z) / (H * 0.16);
			value += (H * 0.13 * dent.pull) / (1 + d ** 2) ** 1.5;
		}
		return value;
	};

	/** Screen position and scale of a point `y` below the flat sheet. */
	project = (x: number, z: number, y: number): [number, number, number] => {
		const focal = this.H * 2.4;
		const s = focal / (focal - z * COS + y * SIN);
		return [
			this.W / 2 + (x - this.W / 2) * s,
			this.H * this.horizonY + (y * COS + z * SIN) * s,
			s,
		];
	};

	onSheet = (x: number, z: number) => this.project(x, z, this.drop(x, z));

	drawMesh(anchorX: number) {
		const { ctx, W, H } = this;
		const step = this.rem * 2;
		const reach = H * 0.85;
		const sample = 10;
		const depth = this.scene.depth();
		// Lines get stronger the deeper they sink, so the wells read as volume.
		const alphas = [0.14, 0.22, 0.32, 0.44, 0.56, 0.7];
		const buckets = alphas.map(() => new Path2D());
		const line = (from: number, to: number, at: (v: number) => Point) => {
			let previous: Point | null = null;
			for (let v = from; v <= to; v += sample) {
				const [x, z] = at(v);
				const y = this.drop(x, z);
				const [px, py] = this.project(x, z, y);
				if (previous) {
					const level = Math.max(0, Math.min(5, Math.floor((y / depth) * 8 - 0.6)));
					buckets[level].moveTo(previous[0], previous[1]);
					buckets[level].lineTo(px, py);
				}
				previous = [px, py];
			}
		};
		for (let z = 0; z <= reach; z += step) {
			line(-W * 0.3, W * 1.3, (v) => [v, z]);
			if (z) line(-W * 0.3, W * 1.3, (v) => [v, -z]);
		}
		for (let i = Math.floor((-W * 0.3 - anchorX) / step); anchorX + i * step < W * 1.3; i++) {
			line(-reach, reach, (v) => [anchorX + i * step, v]);
		}
		ctx.lineWidth = 1;
		ctx.strokeStyle = this.colors.brand;
		buckets.forEach((path, i) => {
			ctx.globalAlpha = alphas[i];
			ctx.stroke(path);
		});
		ctx.globalAlpha = 1;
	}

	/** Light around (cx, 0), painted on the sheet itself so it bends with it.
	 *  `light` gives the opacity at distance r. */
	drawLight(cx: number, reach: number, light: (r: number) => number) {
		const { ctx } = this;
		const rings = 30;
		const sides = 56;
		const ring = (r: number) => {
			const points: Point[] = [];
			for (let i = 0; i <= sides; i++) {
				const angle = (i / sides) * Math.PI * 2;
				const [x, y] = this.onSheet(cx + r * Math.cos(angle), r * Math.sin(angle));
				points.push([x, y]);
			}
			return points;
		};
		ctx.fillStyle = this.colors.accent;
		let inner = ring(0);
		for (let i = 1; i <= rings; i++) {
			const r = (i / rings) * reach;
			const outer = ring(r);
			const band = new Path2D();
			for (let j = 0; j < sides; j++) {
				band.moveTo(inner[j][0], inner[j][1]);
				band.lineTo(outer[j][0], outer[j][1]);
				band.lineTo(outer[j + 1][0], outer[j + 1][1]);
				band.lineTo(inner[j + 1][0], inner[j + 1][1]);
				band.closePath();
			}
			ctx.globalAlpha = Math.min(0.6, light(r));
			ctx.fill(band);
			inner = outer;
		}
		ctx.globalAlpha = 1;
	}

	/** Label with a 24px stroke icon, centred on x with its bottom edge at `bottom`.
	 *  `margin` keeps it at least that far from the sides of the canvas. */
	drawChip(x: number, bottom: number, size: number, label: string, icon: Path2D, encrypted: boolean, margin = -Infinity) {
		const { ctx, colors } = this;
		ctx.save();
		ctx.font = `600 ${size}px ${colors.mono}`;
		ctx.textAlign = 'left';
		ctx.textBaseline = 'middle';
		const side = size * 1.25;
		const pad = size * 0.75;
		const width = pad * 2 + side + size * 0.5 + ctx.measureText(label).width;
		const height = size * 2.2;
		const left = Math.max(margin, Math.min(this.W - margin - width, x - width / 2));
		const top = bottom - height;
		ctx.beginPath();
		ctx.roundRect(left, top, width, height, 4);
		ctx.fillStyle = encrypted ? BLUE : colors.surface;
		ctx.fill();
		ctx.lineWidth = 1;
		ctx.strokeStyle = encrypted ? colors.accent : colors.edge;
		ctx.stroke();
		ctx.fillStyle = encrypted ? PALE : colors.text;
		ctx.fillText(label, left + pad + side + size * 0.5, top + height / 2);
		ctx.translate(left + pad, top + (height - side) / 2);
		ctx.scale(side / 24, side / 24);
		ctx.lineWidth = 2.2;
		ctx.lineCap = 'round';
		ctx.lineJoin = 'round';
		ctx.strokeStyle = encrypted ? PALE : PLAIN;
		ctx.stroke(icon);
		ctx.restore();
	}

	/** Inverse of project() on the flat sheet. */
	private unproject(px: number, py: number): Point {
		const focal = this.H * 2.4;
		const y = py - this.H * this.horizonY;
		const z = (y * focal) / (focal * SIN + y * COS);
		const s = focal / (focal - z * COS);
		return [this.W / 2 + (px - this.W / 2) / s, z];
	}

	private readColors() {
		const css = getComputedStyle(document.documentElement);
		const get = (name: string) => css.getPropertyValue(name).trim();
		this.colors.brand = get('--brand');
		this.colors.accent = get('--accent');
		this.colors.bg = get('--bg');
		this.colors.text = get('--text');
		this.colors.surface = get('--surface');
		this.colors.edge = get('--line-strong');
		this.colors.mono = get('--mono');
	}

	private resize() {
		const { canvas } = this;
		const dpr = Math.min(window.devicePixelRatio || 1, 2);
		this.W = canvas.clientWidth;
		this.H = canvas.clientHeight;
		this.rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
		canvas.width = Math.round(this.W * dpr);
		canvas.height = Math.round(this.H * dpr);
		this.ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		this.scene.resize?.();
	}

	private frame = (now: number) => {
		this.raf = 0;
		const dt = this.last ? Math.min(50, now - this.last) / 1000 : 0;
		this.last = now;
		this.clock += dt;
		const { dent } = this;
		dent.x += (dent.tx - dent.x) * 0.14;
		dent.z += (dent.tz - dent.z) * 0.14;
		dent.pull += (dent.target - dent.pull) * 0.08;
		this.draw(dt);
		if (this.playing && this.visible) this.raf = requestAnimationFrame(this.frame);
	};

	private sync() {
		const { toggle, playing } = this;
		this.root.classList.toggle('is-playing', playing);
		const label = (playing ? toggle.dataset.pause : toggle.dataset.play)!;
		toggle.setAttribute('aria-label', label);
		toggle.title = label;
		this.last = 0;
		if (playing && this.visible) {
			if (!this.raf) this.raf = requestAnimationFrame(this.frame);
		} else {
			cancelAnimationFrame(this.raf);
			this.raf = 0;
			this.draw();
		}
	}
}
