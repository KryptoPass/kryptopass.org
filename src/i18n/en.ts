import type es from './es';

const en: typeof es = {
	meta: {
		title: 'KryptoPass — Your passwords and OpenPGP keys, on your own computer',
		description:
			'A free, open-source password manager built natively for KDE Plasma. Every entry is encrypted with your own GnuPG key and the vault never leaves your devices. No account and no cloud.',
	},
	nav: {
		skip: 'Skip to content',
		label: 'Main',
		product: 'Product',
		security: 'Security',
		download: 'Download',
		community: 'Community',
		github: 'KryptoPass on GitHub',
		theme: 'Switch between light and dark theme',
		language: 'Leer en español',
		languageCode: 'ES',
		menu: 'Menu',
		closeMenu: 'Close menu',
	},
	banner: {
		lead: 'KryptoPass 0.1.0 is in early development',
		note: 'Sync and Android are experimental',
		link: 'See status',
	},
	hero: {
		tags: ['Free software', 'No account', 'No cloud'],
		titleLines: ['Your passwords', 'and OpenPGP keys,', 'on your own computer.'],
		lead: 'KryptoPass is a free, open-source password manager built natively for KDE Plasma. Every entry is encrypted with your own GnuPG key before it is saved, and the vault never leaves your devices.',
		download: 'Download',
		how: 'How it protects your data',
		meta: 'For KDE Plasma (Linux) · 0.1.0 in development · GPL-3.0',
		shotAlt:
			'KryptoPass window with the entry list and the details of a login with a TOTP code.',
		calloutEncrypted: 'Encrypted with OpenPGP',
		calloutLocal: 'Only on your devices',
		scroll: 'Scroll',
		figure: 'Fig. 01 — Vault',
	},
	ticker: [
		'OpenPGP',
		'GnuPG',
		'Noise XX',
		'Qt 6 + Kirigami',
		'GPL-3.0',
		'No account',
		'No cloud',
		'Only on your devices',
		'Encrypted .kpb',
		'KDE Plasma',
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
		preview: {
			title: 'kryptopass — vault',
			vault: {
				folder: 'Work',
				kind: 'Login',
				entries: ['github.com', 'gitlab.com', 'kde.org'],
				status: '3 items · encrypted',
			},
			key: {
				cmd: 'gpg --encrypt --recipient 0x7D9F',
				lines: ['-----BEGIN PGP MESSAGE-----', 'hQEMA7d9…encrypted with your key…', '-----END PGP MESSAGE-----'],
				status: 'Encrypted with your public key',
			},
			backup: {
				file: 'kryptopass-2026-12-20.kpb',
				status: 'Encrypted backup · 1 file',
				restore: 'Restore',
				cmd: 'gpg --decrypt',
			},
			search: {
				placeholder: 'Search the vault…',
				query: 'git',
				results: ['github.com', 'gitlab.com'],
				status: 'Index kept in protected memory',
			},
			lock: {
				state: 'Vault locked',
				time: '04:59',
				note: 'Clipboard clears itself in 10 s',
			},
			desktop: {
				themeLabel: 'Theme',
				themeValue: 'Breeze dark',
				shortcutLabel: 'Show window',
				shortcut: 'Meta + Shift + K',
				import: 'Import from Proton Pass',
			},
		},
	},
	shots: {
		index: '02',
		eyebrow: 'Inside the app',
		titleLines: ['A look', 'inside.'],
		items: [
			{
				image: 'keys',
				tag: 'A — Keys',
				title: 'Your OpenPGP keys, in one place',
				text: 'Manage your identity, its subkeys, expiry and key security from the app itself.',
				alt: 'KryptoPass keys screen with an OpenPGP identity, its subkeys and the security tab.',
			},
			{
				image: 'import',
				tag: 'B — Import',
				title: 'Bring it over from Proton Pass',
				text: 'Import logins, notes, cards, Wi-Fi networks and folders. Everything is encrypted with your key before it is saved.',
				alt: 'KryptoPass import dialog summarising the items to import from Proton Pass.',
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
		pairTitle: 'Pairing without trusting a server',
		pairText:
			'Devices connect with the Noise XX protocol and a short code you compare yourself. Devices you have already authorised reconnect without repeating the ritual. The signalling relay only routes messages between them.',
		honestTitle: 'Upfront about the details',
		honestText:
			"Names, folders and recipients' fingerprints stay as unencrypted metadata on each device. That is what lets you list and search the vault without decrypting all of it.",
		note: 'Sync and Android have not yet had an independent security review.',
	},
	download: {
		index: '04',
		eyebrow: 'Download',
		titleLines: ['Start', 'using it.'],
		lead: 'KryptoPass is free software under GPL-3.0. Download the latest release or build it from source.',
		primary: 'Latest release',
		secondary: 'Build from source',
		version: 'Version 0.1.0 · Linux / KDE Plasma',
		packages: 'There are no AUR or Flatpak packages yet; they are on the roadmap.',
		status: {
			label: 'Project status',
			value: '0.1.0 · early development',
			text: 'The desktop vault, import, backups and desktop integration are ready to use. Android pairing, the Internet transport and sync are experimental and have not yet had an independent security review.',
			rows: [
				{ label: 'Desktop vault', value: 'ready', state: 'ok' },
				{ label: 'Import, backups and integration', value: 'ready', state: 'ok' },
				{ label: 'Android pairing', value: 'experimental · unaudited', state: 'warn' },
				{ label: 'Internet transport and sync', value: 'experimental · unaudited', state: 'warn' },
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
			text: "What's coming before 1.0.",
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
