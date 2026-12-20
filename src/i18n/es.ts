const es = {
	meta: {
		title: 'KryptoPass — Tus contraseñas y claves OpenPGP, en tu equipo',
		description:
			'Gestor de contraseñas libre y nativo de KDE Plasma. Cada entrada se cifra con tu propia clave de GnuPG y la bóveda no sale de tus dispositivos. Sin cuentas y sin nube.',
	},
	nav: {
		skip: 'Saltar al contenido',
		label: 'Principal',
		product: 'Producto',
		security: 'Seguridad',
		download: 'Descargar',
		community: 'Comunidad',
		github: 'KryptoPass en GitHub',
		theme: 'Cambiar entre tema claro y oscuro',
		language: 'Read in English',
		languageCode: 'EN',
		menu: 'Menú',
		closeMenu: 'Cerrar menú',
	},
	banner: {
		lead: 'KryptoPass 0.1.0 está en desarrollo temprano',
		note: 'Sync y Android son experimentales',
		link: 'Ver estado',
	},
	hero: {
		tags: ['Software libre', 'Sin cuentas', 'Sin nube'],
		titleLines: ['Tus contraseñas', 'y tus claves OpenPGP,', 'en tu equipo.'],
		lead: 'KryptoPass es un gestor de contraseñas libre y nativo de KDE Plasma. Cada entrada se cifra con tu propia clave de GnuPG antes de guardarse y la bóveda no sale de tus dispositivos.',
		download: 'Descargar',
		how: 'Cómo protege tus datos',
		meta: 'Para KDE Plasma (Linux) · 0.1.0 en desarrollo · GPL-3.0',
		shotAlt:
			'Ventana de KryptoPass con la lista de entradas y el detalle de un inicio de sesión con código TOTP.',
		calloutEncrypted: 'Cifrado con OpenPGP',
		calloutLocal: 'Solo en tu equipo',
		scroll: 'Desplaza',
		figure: 'Fig. 01 — Bóveda',
	},
	ticker: [
		'OpenPGP',
		'GnuPG',
		'Noise XX',
		'Qt 6 + Kirigami',
		'GPL-3.0',
		'Sin cuentas',
		'Sin nube',
		'Solo en tu equipo',
		'.kpb cifrado',
		'KDE Plasma',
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
		preview: {
			title: 'kryptopass — bóveda',
			vault: {
				folder: 'Trabajo',
				kind: 'Inicio de sesión',
				entries: ['github.com', 'gitlab.com', 'kde.org'],
				status: '3 elementos · cifrados',
			},
			key: {
				cmd: 'gpg --encrypt --recipient 0x7D9F',
				lines: ['-----BEGIN PGP MESSAGE-----', 'hQEMA7d9…cifrado con tu clave…', '-----END PGP MESSAGE-----'],
				status: 'Cifrado con tu clave pública',
			},
			backup: {
				file: 'kryptopass-2026-12-20.kpb',
				status: 'Copia cifrada · 1 archivo',
				restore: 'Restaurar',
				cmd: 'gpg --decrypt',
			},
			search: {
				placeholder: 'Buscar en la bóveda…',
				query: 'git',
				results: ['github.com', 'gitlab.com'],
				status: 'Índice en memoria protegida',
			},
			lock: {
				state: 'Bóveda bloqueada',
				time: '04:59',
				note: 'El portapapeles se vacía a los 10 s',
			},
			desktop: {
				themeLabel: 'Tema',
				themeValue: 'Breeze oscuro',
				shortcutLabel: 'Mostrar ventana',
				shortcut: 'Meta + Shift + K',
				import: 'Importar desde Proton Pass',
			},
		},
	},
	shots: {
		index: '02',
		eyebrow: 'Por dentro',
		titleLines: ['Así se ve', 'por dentro.'],
		items: [
			{
				image: 'keys',
				tag: 'A — Claves',
				title: 'Tus claves OpenPGP, en su sitio',
				text: 'Gestiona tu identidad, sus subclaves, la caducidad y la seguridad de la clave desde la propia app.',
				alt: 'Pantalla de claves de KryptoPass con una identidad OpenPGP, sus subclaves y la pestaña de seguridad.',
			},
			{
				image: 'import',
				tag: 'B — Importar',
				title: 'Traelo de Proton Pass',
				text: 'Importa inicios de sesión, notas, tarjetas, redes Wi-Fi y carpetas. Todo se cifra con tu clave antes de guardarlo.',
				alt: 'Diálogo de importación de KryptoPass con el resumen de elementos que se importarán desde Proton Pass.',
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
		pairTitle: 'Emparejar sin confiar en un servidor',
		pairText:
			'Los dispositivos se conectan con el protocolo Noise XX y un código corto que comparas tú mismo. Los ya autorizados se reconectan sin repetir el ritual. El relay de señalización solo enruta mensajes entre ellos.',
		honestTitle: 'Claro con los detalles',
		honestText:
			'Los nombres, las carpetas y las huellas de los destinatarios quedan como metadatos sin cifrar en cada dispositivo. Es lo que permite listar y buscar la bóveda sin descifrarla entera.',
		note: 'Sync y Android aún no han pasado una revisión de seguridad independiente.',
	},
	download: {
		index: '04',
		eyebrow: 'Descargar',
		titleLines: ['Empieza', 'a usarlo.'],
		lead: 'KryptoPass es software libre bajo GPL-3.0. Descarga la última versión o compílalo desde el código fuente.',
		primary: 'Última versión',
		secondary: 'Compilar desde el código fuente',
		version: 'Versión 0.1.0 · Linux / KDE Plasma',
		packages: 'Todavía no hay paquetes para AUR ni Flatpak; están en la hoja de ruta.',
		status: {
			label: 'Estado del proyecto',
			value: '0.1.0 · desarrollo temprano',
			text: 'La bóveda de escritorio, la importación, las copias de seguridad y la integración con el escritorio ya están listas para usar. El emparejamiento con Android, el transporte por Internet y Sync son experimentales y aún no tienen una revisión de seguridad independiente.',
			rows: [
				{ label: 'Bóveda de escritorio', value: 'lista', state: 'ok' },
				{ label: 'Importación, copias e integración', value: 'listas', state: 'ok' },
				{ label: 'Emparejamiento con Android', value: 'experimental · sin auditoría', state: 'warn' },
				{ label: 'Transporte por Internet y Sync', value: 'experimental · sin auditoría', state: 'warn' },
			],
		},
	},
	community: {
		index: '05',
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
			text: 'Lo que viene antes de la 1.0.',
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
