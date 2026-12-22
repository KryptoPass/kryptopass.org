const es = {
	meta: {
		title: 'KryptoPass — Tus contraseñas y claves OpenPGP, en tu equipo',
		description:
			'Gestor de contraseñas libre y nativo de KDE Plasma. Cada entrada se cifra con tu propia clave de GnuPG y la bóveda vive en tus dispositivos. Sin cuentas.',
	},
	nav: {
		skip: 'Saltar al contenido',
		label: 'Principal',
		product: 'Producto',
		security: 'Seguridad',
		sync: 'Sync',
		download: 'Descargar',
		docs: 'Docs',
		community: 'Comunidad',
		github: 'KryptoPass en GitHub',
		theme: 'Cambiar entre tema claro y oscuro',
		language: 'Read in English',
		languageCode: 'EN',
		menu: 'Menú',
		closeMenu: 'Cerrar menú',
	},
	banner: {
		text: 'KryptoPass 1.0 ya está disponible: guía de instalación, uso y seguridad en la documentación.',
		link: 'Leer la documentación',
		close: 'Cerrar aviso',
	},
	hero: {
		tags: ['Software libre', 'Sin cuentas', 'Cifrado OpenPGP'],
		titleLines: ['Tus contraseñas', 'y tus claves OpenPGP,', 'en tu equipo.'],
		lead: 'KryptoPass es un gestor de contraseñas libre y nativo de KDE Plasma. Cada entrada se cifra con tu propia clave de GnuPG antes de guardarse y la bóveda vive en tus dispositivos.',
		download: 'Descargar',
		how: 'Cómo protege tus datos',
		meta: 'Linux (KDE Plasma) y Android · 1.0 · GPL-3.0',
		scroll: 'Desliza para explorar',
	},
	showcase: {
		label: 'Capturas de KryptoPass',
		role: 'carrusel',
		slideRole: 'diapositiva',
		goTo: 'Ir a la captura',
		slides: [
			{
				image: '/media/showcase/01-vault.webp',
				title: 'Bóveda',
				text: 'Tus accesos, notas, códigos TOTP y tarjetas en una sola ventana. Cada entrada se cifra con tu clave antes de guardarse.',
				alt: 'Ventana de KryptoPass con la lista de entradas y el detalle de un inicio de sesión con código TOTP.',
			},
			{
				image: '/media/showcase/02-keys.webp',
				title: 'Claves OpenPGP',
				text: 'Gestiona tus identidades, subclaves, contactos y servidores de claves desde la app, con tu llavero de GnuPG siempre bajo control.',
				alt: 'Ventana de claves de KryptoPass con la identidad y la pestaña de servidores y firmas.',
			},
			{
				image: '/media/showcase/03-import.webp',
				title: 'Importar',
				text: 'Trae tus datos desde Proton Pass con un asistente que muestra qué se va a importar y con qué clave se cifrará.',
				alt: 'Diálogo de importación de KryptoPass desde Proton Pass con el resumen de elementos a importar.',
			},
			{
				image: '/media/showcase/04-vault-key.webp',
				title: 'Clave de la bóveda',
				text: 'Al crear la bóveda eliges entre una clave propia de KryptoPass o una de tus claves OpenPGP existentes.',
				alt: 'Asistente inicial de KryptoPass para elegir la clave de la bóveda.',
			},
		],
	},
	ticker: [
		'OpenPGP',
		'GnuPG',
		'Noise XX',
		'Qt 6 + Kirigami',
		'GPL-3.0',
		'Sin cuentas',
		'Sync entre dispositivos',
		'Android',
		'KDE Plasma',
		'Cifrado con tu clave',
	],
	features: {
		index: '01',
		eyebrow: 'Producto',
		titleLines: ['Todo lo que guardas,', 'en su sitio.'],
		lead: 'Más que una lista de contraseñas: una bóveda para los secretos de tu día a día.',
		items: [
			{
				title: 'Una bóveda para todo',
				text: 'Inicios de sesión, notas, códigos TOTP, claves SSH, redes Wi-Fi, tarjetas, identidades, licencias y campos propios, con carpetas e historial de versiones.',
			},
			{
				title: 'Cifrado con tu clave',
				text: 'Cada entrada se cifra con OpenPGP usando tu propia clave, que vive en tu llavero de GnuPG y no en la nube de nadie.',
			},
			{
				title: 'Copias de seguridad cifradas',
				text: 'Respalda toda la bóveda en un único archivo .kpb cifrado, elige quién puede abrirlo y restáuralo cuando lo necesites.',
			},
			{
				title: 'Búsqueda privada',
				text: 'Encuentra un inicio de sesión al instante. El índice se guarda en memoria protegida mientras la bóveda está abierta.',
			},
			{
				title: 'Se bloquea cuando te alejas',
				text: 'La bóveda se cierra con tu sesión, al suspender el equipo o tras un rato sin uso. El portapapeles se vacía solo.',
			},
			{
				title: 'Nativo en KDE Plasma',
				text: 'Qt 6 y Kirigami, sigue tu tema, atajos configurables, integración con el navegador e importación desde Proton Pass.',
			},
		],
	},
	compare: {
		index: '02',
		eyebrow: 'Comparación',
		titleLines: ['Hecho distinto,', 'a propósito.'],
		lead: 'Cada enfoque tiene sus ventajas: lo que ganas con KryptoPass y lo que hoy hace mejor un gestor en la nube.',
		note: 'Gestores de referencia: Bitwarden, 1Password y Proton Pass, según su documentación pública. Diciembre de 2026.',
		label: 'Comparación entre KryptoPass y un gestor en la nube',
		columns: ['KryptoPass', 'Gestor en la nube'],
		rows: [
			{
				icon: 'lock',
				label: 'Cifrado de extremo a extremo',
				kp: { state: 'ok', text: 'Con tu clave OpenPGP' },
				other: { state: 'ok', text: 'Con la contraseña de tu cuenta' },
			},
			{
				icon: 'user',
				label: 'Sin cuenta ni servidor',
				kp: { state: 'ok', text: 'La bóveda vive en tu equipo' },
				other: { state: 'no', text: 'Cuenta obligatoria; alguno admite servidor propio' },
			},
			{
				icon: 'key',
				label: 'Claves OpenPGP',
				kp: { state: 'ok', text: 'Gestión incluida en la app' },
				other: { state: 'no', text: 'No es su función' },
			},
			{
				icon: 'desktop',
				label: 'Integración con KDE Plasma',
				kp: { state: 'ok', text: 'Nativa, con widget y KRunner' },
				other: { state: 'partial', text: 'App de escritorio genérica' },
			},
			{
				icon: 'code',
				label: 'Precio y código',
				kp: { state: 'ok', text: 'Gratis · GPL-3.0' },
				other: { state: 'partial', text: 'Planes gratis o de pago; algunos, de código abierto' },
			},
			{
				icon: 'sync',
				label: 'Sincronización',
				kp: { state: 'ok', text: 'Directa entre tus dispositivos' },
				other: { state: 'ok', text: 'Automática, a través de su nube' },
			},
			{
				icon: 'phone',
				label: 'Plataformas',
				kp: { state: 'partial', text: 'Linux y Android' },
				other: { state: 'ok', text: 'Las principales, de escritorio y móvil' },
			},
			{
				icon: 'vault',
				label: 'Autocompletado y passkeys',
				kp: { state: 'partial', text: 'Extensión de navegador; passkeys, más adelante' },
				other: { state: 'ok', text: 'Sí, en navegador y móvil' },
			},
			{
				icon: 'shield',
				label: 'Auditoría independiente',
				kp: { state: 'no', text: 'Todavía no' },
				other: { state: 'ok', text: 'Sí, con informes publicados' },
			},
			{
				icon: 'backup',
				label: 'Si pierdes el acceso',
				kp: { state: 'partial', text: 'Solo con tu copia de la clave' },
				other: { state: 'partial', text: 'Opciones de recuperación, según el servicio' },
			},
		],
	},
	security: {
		index: '03',
		eyebrow: 'Seguridad',
		titleLines: ['Seguridad que no', 'depende de una nube.'],
		lead: 'Tus secretos se cifran antes de tocar el disco. OpenPGP protege el contenido; tú controlas las claves.',
		steps: [
			{
				title: 'Tú creas una entrada',
				text: 'Un inicio de sesión, una nota, una clave: lo que necesites guardar.',
			},
			{
				title: 'OpenPGP la cifra',
				text: 'Con la clave de tu llavero de GnuPG, en tu equipo, antes de escribir nada.',
			},
			{
				title: 'Se queda contigo',
				text: 'El resultado se guarda en una base local. Ningún servidor necesita tus secretos.',
			},
		],
		well: {
			alt: 'Una cuadrícula hundida por el peso de la bóveda: los secretos legibles se acercan, OpenPGP los cifra al cruzar el horizonte y caen dentro.',
			play: 'Reproducir animación',
			pause: 'Pausar animación',
			secrets: [
				{ kind: 'login', text: 'faro-lunes-73' },
				{ kind: 'wifi', text: '3gatosypan' },
				{ kind: 'card', text: '4000 1234 5678' },
				{ kind: 'code', text: '482 913' },
				{ kind: 'note', text: 'PIN portal: 4071' },
				{ kind: 'key', text: 'id_ed25519' },
			],
		},
		approveTitle: 'Tú apruebas cada uso',
		approveText:
			'Cuando Git, SSH u otro programa pide tu clave, ves quién la pide y para qué. Respondes en el equipo o en el móvil.',
		honestTitle: 'Claro con los detalles',
		honestText:
			'Los nombres, las carpetas y lo que se puede buscar también van cifrados: con la bóveda cerrada no se lista nada. Lo que sí queda a la vista en tu disco es la estructura: cuántos elementos hay, cuándo cambiaron, para qué claves están cifrados y los iconos de las webs, que pueden revelar dónde tienes cuenta.',
	},
	sync: {
		index: '04',
		eyebrow: 'Sync entre dispositivos',
		titleLines: ['Tus dispositivos', 'se hablan entre ellos.'],
		lead: 'En casa, en la calle o en el trabajo: guardas algo en tu equipo y llega a tu móvil. Viaja cifrado, y solo tus dispositivos pueden abrirlo.',
		routesLabel: 'Dónde estás',
		routes: [
			{
				place: 'En casa',
				tag: 'LAN',
				title: 'Aquí no hay servidor',
				text: 'Tu equipo y tu móvil se hablan por tu Wi-Fi. Nada sale de casa y ni siquiera hace falta Internet.',
			},
			{
				place: 'En la calle',
				tag: 'P2P · WebRTC',
				title: 'Sales y siguen hablando',
				text: 'Con tus datos o la Wi-Fi de una cafetería, el móvil conecta directamente con el equipo que dejaste encendido en casa.',
			},
			{
				place: 'En el trabajo',
				tag: 'TURN',
				title: 'Aunque la red ponga trabas',
				text: 'Si no deja conectar directamente, un mensajero lleva tus datos en un sobre cerrado que no puede abrir.',
			},
		],
		scene: {
			alt: 'Una casa con un equipo y un móvil que se comunican dentro. El móvil sale a la calle y luego al trabajo, y sigue conectado con el equipo de casa.',
			play: 'Reproducir animación',
			pause: 'Pausar animación',
			labels: { computer: 'Tu equipo', phone: 'Tu móvil', relay: 'no puede abrirlo' },
			items: [
				{ kind: 'wifi', text: 'Wi-Fi: 3gatosypan' },
				{ kind: 'code', text: '482 913' },
			],
		},
		pair: {
			title: 'Siete emojis y listo',
			text: 'Escanea el QR y comprueba que salen los mismos en las dos pantallas. Así sabes que no hay nadie en medio. Después se reconectan solos.',
			emojis: [
				{ emoji: '🚀', name: 'Cohete' },
				{ emoji: '🐙', name: 'Pulpo' },
				{ emoji: '🔑', name: 'Llave' },
				{ emoji: '🍕', name: 'Pizza' },
				{ emoji: '🐧', name: 'Pingüino' },
				{ emoji: '🎸', name: 'Guitarra' },
				{ emoji: '🌵', name: 'Cactus' },
			],
		},
		server: {
			title: '¿Y el servidor?',
			text: 'Solo ayuda a que tus dispositivos se encuentren cuando estás fuera. Sabe desde dónde se conectan, pero nunca ve tus contraseñas ni tus claves. Y si quieres, pones el tuyo.',
			tech: ['WebRTC', 'Noise XX', 'X25519', 'AES-256-GCM'],
		},
	},
	download: {
		index: '05',
		eyebrow: 'Descargar',
		titleLines: ['Empieza', 'a usarlo.'],
		lead: 'KryptoPass es software libre bajo GPL-3.0. Descarga la última versión o compílalo desde el código fuente.',
		linux: 'Linux · KDE Plasma',
		android: 'Android',
		linuxLabel: 'Descargar KryptoPass para Linux',
		androidLabel: 'Descargar KryptoPass para Android',
		secondary: 'Compilar desde el código fuente',
		version: 'Versión 1.0 · Linux y Android',
		packages: 'Instaladores, paquetes y código fuente en GitHub.',
		start: {
			title: 'Tus primeros minutos',
			steps: [
				{ title: 'Crea tu bóveda', text: 'KryptoPass genera la clave que la cierra, o usas una tuya.' },
				{ title: 'Copia tu clave', text: 'Guárdala aparte: si pierdes el equipo, es lo que te devuelve la bóveda.' },
				{ title: 'Trae lo que ya tienes', text: 'Importa desde Proton Pass o guarda tu primera contraseña.' },
				{ title: 'Suma tu móvil', text: 'Escanea un QR, compara siete emojis y listo.' },
			],
		},
	},
	community: {
		index: '06',
		eyebrow: 'Comunidad',
		titleLines: ['La colaboración', 'es bienvenida.'],
		lead: '¿Encontraste un fallo, tienes una idea o quieres ayudar? Abre una issue, envía un pull request o pásate a saludar.',
		github: {
			title: 'GitHub',
			text: 'Código, issues y pull requests.',
			link: 'Ver el código',
		},
		discord: {
			title: 'Discord',
			text: 'Charla con el equipo y la comunidad.',
			link: 'Entrar al Discord',
		},
		roadmap: {
			title: 'Hoja de ruta',
			text: 'Lo que viene después de la 1.0.',
			link: 'Leer la hoja de ruta',
		},
		reposTitle: 'Código abierto, en abierto',
		repos: [
			{
				name: 'KryptoPass',
				text: 'App de escritorio para KDE Plasma (Rust, Qt 6, Kirigami).',
			},
			{
				name: 'kryptopass-core',
				text: 'Núcleo en Rust sin UI: bóveda, OpenPGP, emparejamiento y Sync.',
			},
			{
				name: 'kryptopass-relay',
				text: 'Relay de señalización para conexiones por Internet. Nunca ve la bóveda ni las claves.',
			},
		],
	},
	footer: {
		tagline: 'KryptoPass, del griego kryptós («secreto») y pass.',
		license:
			'© 2026 colaboradores de KryptoPass · GPL-3.0-or-later. KryptoPass es un proyecto independiente y no forma parte de KDE.',
		backToTop: 'Volver arriba',
	},
};

export default es;
