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
				image: '/media/showcase/01-vault.webp',
				title: 'Vault',
				text: 'Your logins, notes, TOTP codes and cards in a single window. Every entry is encrypted with your key before it is saved.',
				alt: 'KryptoPass window with the entry list and the details of a login with a TOTP code.',
			},
			{
				image: '/media/showcase/02-keys.webp',
				title: 'OpenPGP keys',
				text: 'Manage your identities, subkeys, contacts and keyservers from the app, with your GnuPG keyring always under your control.',
				alt: 'KryptoPass keys window with the identity and the servers and signatures tab.',
			},
			{
				image: '/media/showcase/03-import.webp',
				title: 'Import',
				text: 'Bring your data over from Proton Pass with a wizard that shows what will be imported and which key will encrypt it.',
				alt: 'KryptoPass import dialog from Proton Pass with a summary of the items to import.',
			},
			{
				image: '/media/showcase/04-vault-key.webp',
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
		lead: 'No account and no mandatory cloud. This is how the experience changes next to a cloud password manager.',
		label: 'Comparison between KryptoPass and a cloud password manager',
		columns: ['KryptoPass', 'Cloud password manager'],
		rows: [
			{ label: 'Where your vault lives', kp: 'On your own devices', other: 'On their servers' },
			{ label: 'Encryption', kp: 'With your own OpenPGP key', other: 'With a service-managed key' },
			{ label: 'OpenPGP keys', kp: 'Managed in the app', other: 'Usually not' },
			{ label: 'Account and price', kp: 'No account · GPL-3.0', other: 'Account and subscription' },
			{ label: 'KDE Plasma', kp: 'Native, with widget and KRunner', other: 'Web or Electron app' },
			{ label: 'Sync', kp: 'Directly between your devices', other: 'Through their cloud' },
			{ label: 'Approve from your phone', kp: 'Yes, with KryptoPass Android', other: 'Usually not' },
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
		pairTitle: 'Pairing without trusting a server',
		pairText:
			'Devices connect with the Noise XX protocol and a short code you compare yourself. Devices you have already authorised reconnect without repeating the ritual. The signalling relay only routes messages between them.',
		honestTitle: 'Upfront about the details',
		honestText:
			"Names, folders and recipients' fingerprints stay as unencrypted metadata on each device. That is what lets you list and search the vault without decrypting all of it.",
	},
	download: {
		index: '04',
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
		status: {
			label: 'Release status',
			value: '1.0 · stable',
			text: 'The desktop vault, import, backups, desktop integration, Android pairing and sync are ready. KryptoPass 1.0 is a stable home for your passwords and OpenPGP keys.',
			rows: [
				{ label: 'Desktop vault', value: 'ready', state: 'ok' },
				{ label: 'Import, backups and integration', value: 'ready', state: 'ok' },
				{ label: 'Sync across devices', value: 'ready', state: 'ok' },
				{ label: 'Android app', value: 'available', state: 'ok' },
			],
		},
	},
	community: {
		index: '05',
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
