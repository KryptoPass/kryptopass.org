import type es from './es';

const en: typeof es = {
	meta: {
		title: 'KryptoPass — Your passwords and OpenPGP keys, on your own computer',
		description:
			'A free, open-source password manager built natively for KDE Plasma. Every entry is encrypted with your own GnuPG key and the vault lives on your devices. No account required.',
	},
	nav: {
		skip: 'Skip to content',
		label: 'Main',
		product: 'Product',
		security: 'Security',
		sync: 'Sync',
		download: 'Download',
		docs: 'Docs',
		community: 'Community',
		github: 'KryptoPass on GitHub',
		theme: 'Switch between light and dark theme',
		language: 'Leer en español',
		languageCode: 'ES',
		menu: 'Menu',
		closeMenu: 'Close menu',
	},
	banner: {
		text: 'KryptoPass 1.0 is out now: installation, usage and security guides in the documentation.',
		link: 'Read the documentation',
		close: 'Dismiss announcement',
	},
	hero: {
		tags: ['Free software', 'No account', 'OpenPGP encryption'],
		titleLines: ['Your passwords', 'and OpenPGP keys,', 'on your own computer.'],
		lead: 'KryptoPass is a free, open-source password manager built natively for KDE Plasma. Every entry is encrypted with your own GnuPG key before it is saved, and the vault lives on your devices.',
		download: 'Download',
		how: 'How it protects your data',
		meta: 'Linux (KDE Plasma) and Android · 1.0 · GPL-3.0',
		scroll: 'Scroll to explore',
	},
	showcase: {
		label: 'KryptoPass screenshots',
		role: 'carousel',
		slideRole: 'slide',
		goTo: 'Go to screenshot',
		slides: [
			{
				image: '/media/en/showcase/01-vault.webp',
				title: 'Vault',
				text: 'Your logins, notes, TOTP codes and cards in a single window. Every entry is encrypted with your key before it is saved.',
				alt: 'KryptoPass window with the entry list and the details of a login with a TOTP code.',
			},
			{
				image: '/media/en/showcase/02-keys.webp',
				title: 'OpenPGP keys',
				text: 'Manage your identities, subkeys, contacts and keyservers from the app, with your GnuPG keyring always under your control.',
				alt: 'KryptoPass keys window with the identity and the servers and signatures tab.',
			},
			{
				image: '/media/en/showcase/03-import.webp',
				title: 'Import',
				text: 'Bring your data over from Proton Pass with a wizard that shows what will be imported and which key will encrypt it.',
				alt: 'KryptoPass import dialog from Proton Pass with a summary of the items to import.',
			},
			{
				image: '/media/en/showcase/04-vault-key.webp',
				title: 'Vault key',
				text: 'When you create the vault you choose between a KryptoPass key of its own or one of your existing OpenPGP keys.',
				alt: 'KryptoPass first-run wizard to choose the vault key.',
			},
		],
	},
	ticker: [
		'OpenPGP',
		'GnuPG',
		'Noise XX',
		'Qt 6 + Kirigami',
		'GPL-3.0',
		'No account',
		'Sync across devices',
		'Android',
		'KDE Plasma',
		'Encrypted with your key',
	],
	features: {
		index: '01',
		eyebrow: 'Product',
		titleLines: ['Everything you keep,', 'in its place.'],
		lead: 'More than a list of passwords: one vault for the secrets of your everyday life.',
		items: [
			{
				title: 'One vault for everything',
				text: 'Logins, notes, TOTP codes, SSH keys, Wi-Fi networks, cards, identities, licenses and custom fields, with folders and version history.',
			},
			{
				title: 'Encrypted with your key',
				text: "Every entry is encrypted with OpenPGP using your own key, which lives in your GnuPG keyring and not in someone else's cloud.",
			},
			{
				title: 'Encrypted backups',
				text: 'Back up the whole vault to a single encrypted .kpb file, choose who can open it, and restore it when you need to.',
			},
			{
				title: 'Private search',
				text: 'Find a login instantly. The index is kept in protected memory while the vault is open.',
			},
			{
				title: 'Locks when you step away',
				text: 'The vault locks with your session, when the computer suspends, or after a period of inactivity. The clipboard clears itself.',
			},
			{
				title: 'At home on KDE Plasma',
				text: 'Qt 6 and Kirigami, follows your theme, configurable shortcuts, browser integration and import from Proton Pass.',
			},
		],
	},
	compare: {
		index: '02',
		eyebrow: 'Comparison',
		titleLines: ['Different by design.', 'On purpose.'],
		lead: 'Each approach has its strengths: what you gain with KryptoPass, and what a cloud manager does better today.',
		note: 'Reference managers: Bitwarden, 1Password and Proton Pass, based on their public documentation. December 2026.',
		label: 'Comparison between KryptoPass and a cloud password manager',
		columns: ['KryptoPass', 'Cloud password manager'],
		rows: [
			{
				icon: 'lock',
				label: 'End-to-end encryption',
				kp: { state: 'ok', text: 'With your OpenPGP key' },
				other: { state: 'ok', text: 'With your account password' },
			},
			{
				icon: 'user',
				label: 'No account or server',
				kp: { state: 'ok', text: 'The vault lives on your computer' },
				other: { state: 'no', text: 'Account required; some can be self-hosted' },
			},
			{
				icon: 'key',
				label: 'OpenPGP keys',
				kp: { state: 'ok', text: 'Managed in the app' },
				other: { state: 'no', text: 'Not what they are for' },
			},
			{
				icon: 'desktop',
				label: 'KDE Plasma integration',
				kp: { state: 'ok', text: 'Native, with widget and KRunner' },
				other: { state: 'partial', text: 'Generic desktop app' },
			},
			{
				icon: 'code',
				label: 'Price and code',
				kp: { state: 'ok', text: 'Free · GPL-3.0' },
				other: { state: 'partial', text: 'Free or paid plans; some are open source' },
			},
			{
				icon: 'sync',
				label: 'Sync',
				kp: { state: 'ok', text: 'Directly between your devices' },
				other: { state: 'ok', text: 'Automatic, through their cloud' },
			},
			{
				icon: 'phone',
				label: 'Platforms',
				kp: { state: 'partial', text: 'Linux and Android' },
				other: { state: 'ok', text: 'All major desktop and mobile ones' },
			},
			{
				icon: 'vault',
				label: 'Autofill and passkeys',
				kp: { state: 'partial', text: 'Browser extension; passkeys later' },
				other: { state: 'ok', text: 'Yes, in browsers and on mobile' },
			},
			{
				icon: 'shield',
				label: 'Independent audit',
				kp: { state: 'no', text: 'Not yet' },
				other: { state: 'ok', text: 'Yes, with published reports' },
			},
			{
				icon: 'backup',
				label: 'If you lose access',
				kp: { state: 'partial', text: 'Only with your own key backup' },
				other: { state: 'partial', text: 'Recovery options, depending on the service' },
			},
		],
	},
	security: {
		index: '03',
		eyebrow: 'Security',
		titleLines: ["Security that doesn't", 'depend on a cloud.'],
		lead: 'Your secrets are encrypted before they touch the disk. OpenPGP protects the content; you control the keys.',
		steps: [
			{
				title: 'You create an entry',
				text: 'A login, a note, a key: whatever you need to keep safe.',
			},
			{
				title: 'OpenPGP encrypts it',
				text: 'With the key from your GnuPG keyring, on your device, before anything is written.',
			},
			{
				title: 'It stays with you',
				text: 'The result is saved in a local database. No server needs your secrets.',
			},
		],
		well: {
			alt: 'A grid bent by the weight of the vault: readable secrets approach, OpenPGP encrypts them as they cross the horizon, and they fall in.',
			play: 'Play animation',
			pause: 'Pause animation',
			secrets: [
				{ kind: 'login', text: 'harbor-monday-73' },
				{ kind: 'wifi', text: '3catsnbread' },
				{ kind: 'card', text: '4000 1234 5678' },
				{ kind: 'code', text: '482 913' },
				{ kind: 'note', text: 'Door PIN: 4071' },
				{ kind: 'key', text: 'id_ed25519' },
			],
		},
		approveTitle: 'You approve every use',
		approveText:
			'When Git, SSH or another program asks for your key, you see who is asking and why. Answer on your computer or your phone.',
		honestTitle: 'Upfront about the details',
		honestText:
			'Names, folders and everything searchable are encrypted too: while the vault is locked, nothing is listed. What does stay visible on your disk is the structure: how many items there are, when they changed, which keys they are encrypted for, and website icons, which can reveal where you have an account.',
	},
	sync: {
		index: '04',
		eyebrow: 'Sync across devices',
		titleLines: ['Your devices', 'talk to each other.'],
		lead: 'At home, out and about or at work: save something on your computer and it reaches your phone. It travels encrypted, and only your devices can open it.',
		routesLabel: 'Where you are',
		routes: [
			{
				place: 'At home',
				tag: 'LAN',
				title: 'No server here',
				text: 'Your computer and your phone talk over your Wi-Fi. Nothing leaves home, and you do not even need the Internet.',
			},
			{
				place: 'Out and about',
				tag: 'P2P · WebRTC',
				title: 'You leave, they keep talking',
				text: 'On mobile data or a café\'s Wi-Fi, your phone connects directly to the computer you left on at home.',
			},
			{
				place: 'At work',
				tag: 'TURN',
				title: 'Even when the network gets in the way',
				text: 'If it blocks direct connections, a courier carries your data in a sealed envelope it cannot open.',
			},
		],
		scene: {
			alt: 'A house with a computer and a phone talking inside. The phone goes out to the street and then to work, and stays connected to the computer at home.',
			play: 'Play animation',
			pause: 'Pause animation',
			labels: { computer: 'Your computer', phone: 'Your phone', relay: 'cannot open it' },
			items: [
				{ kind: 'wifi', text: 'Wi-Fi: 3catsnbread' },
				{ kind: 'code', text: '482 913' },
			],
		},
		pair: {
			title: 'Seven emoji and done',
			text: 'Scan the QR code and check that both screens show the same ones. That is how you know nobody is in the middle. After that they reconnect on their own.',
			emojis: [
				{ emoji: '🚀', name: 'Rocket' },
				{ emoji: '🐙', name: 'Octopus' },
				{ emoji: '🔑', name: 'Key' },
				{ emoji: '🍕', name: 'Pizza' },
				{ emoji: '🐧', name: 'Penguin' },
				{ emoji: '🎸', name: 'Guitar' },
				{ emoji: '🌵', name: 'Cactus' },
			],
		},
		server: {
			title: 'What about the server?',
			text: 'It only helps your devices find each other when you are away. It knows where they connect from, but never sees your passwords or your keys. And you can run your own.',
			tech: ['WebRTC', 'Noise XX', 'X25519', 'AES-256-GCM'],
		},
	},
	download: {
		index: '05',
		eyebrow: 'Download',
		titleLines: ['Start', 'using it.'],
		lead: 'KryptoPass is free software under GPL-3.0. Download the latest release or build it from source.',
		linux: 'Linux · KDE Plasma',
		android: 'Android',
		linuxLabel: 'Download KryptoPass for Linux',
		androidLabel: 'Download KryptoPass for Android',
		secondary: 'Build from source',
		version: 'Version 1.0 · Linux and Android',
		packages: 'Installers, packages and source code on GitHub.',
		start: {
			title: 'Your first few minutes',
			steps: [
				{ title: 'Create your vault', text: 'KryptoPass makes the key that locks it, or you use your own.' },
				{ title: 'Back up your key', text: 'Keep it somewhere else: if you lose the computer, it is what gets your vault back.' },
				{ title: 'Bring what you have', text: 'Import from Proton Pass or save your first password.' },
				{ title: 'Add your phone', text: 'Scan a QR code, compare seven emojis and you are done.' },
			],
		},
	},
	community: {
		index: '06',
		eyebrow: 'Community',
		titleLines: ['Collaboration', 'is welcome.'],
		lead: 'Found a bug, have an idea, or want to help? Open an issue, send a pull request, or come say hello.',
		github: {
			title: 'GitHub',
			text: 'Code, issues and pull requests.',
			link: 'See the code',
		},
		discord: {
			title: 'Discord',
			text: 'Chat with the team and the community.',
			link: 'Join Discord',
		},
		roadmap: {
			title: 'Roadmap',
			text: "What's coming after 1.0.",
			link: 'Read the roadmap',
		},
		reposTitle: 'Open source, in the open',
		repos: [
			{
				name: 'KryptoPass',
				text: 'Desktop app for KDE Plasma (Rust, Qt 6, Kirigami).',
			},
			{
				name: 'kryptopass-core',
				text: 'Rust core without UI: vault, OpenPGP, pairing and sync.',
			},
			{
				name: 'kryptopass-relay',
				text: 'Signalling relay for connections over the Internet. It never sees the vault or the keys.',
			},
		],
	},
	footer: {
		tagline: 'KryptoPass, from the Greek kryptós ("secret") and pass.',
		license:
			'© 2026 KryptoPass contributors · GPL-3.0-or-later. KryptoPass is an independent project and is not part of KDE.',
		backToTop: 'Back to top',
	},
};

export default en;
