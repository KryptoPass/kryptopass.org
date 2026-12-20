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
		lead: 'Sin cuentas ni nube obligatoria. Así cambia la experiencia frente a un gestor de contraseñas en la nube.',
		label: 'Comparación entre KryptoPass y un gestor en la nube',
		columns: ['KryptoPass', 'Gestor en la nube'],
		rows: [
			{ label: 'Dónde vive tu bóveda', kp: 'En tu equipo', other: 'En sus servidores' },
			{ label: 'Cifrado', kp: 'Con tu propia clave OpenPGP', other: 'Con una clave del servicio' },
			{ label: 'Claves OpenPGP', kp: 'Gestión incluida en la app', other: 'Normalmente no' },
			{ label: 'Cuenta y precio', kp: 'Sin cuenta · GPL-3.0', other: 'Cuenta y suscripción' },
			{ label: 'KDE Plasma', kp: 'Nativa, con widget y KRunner', other: 'Web o app Electron' },
			{ label: 'Sincronización', kp: 'Directa entre tus dispositivos', other: 'A través de su nube' },
			{ label: 'Aprobar desde el móvil', kp: 'Sí, con KryptoPass Android', other: 'Normalmente no' },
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
	},
	download: {
		index: '04',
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
		status: {
			label: 'Estado de la versión',
			value: '1.0 · estable',
			text: 'La bóveda de escritorio, la importación, las copias de seguridad, la integración con el escritorio, el emparejamiento con Android y Sync ya están listos. KryptoPass 1.0 es una base estable para guardar tus contraseñas y claves OpenPGP.',
			rows: [
				{ label: 'Bóveda de escritorio', value: 'lista', state: 'ok' },
				{ label: 'Importación, copias e integración', value: 'listas', state: 'ok' },
				{ label: 'Sync entre dispositivos', value: 'listo', state: 'ok' },
				{ label: 'App Android', value: 'disponible', state: 'ok' },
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
