import type { Lang } from '.'

// One block of a docs section. The page renders plain text only: no HTML in these strings.
export type DocBlock =
  | { kind: 'p'; text: string }
  | { kind: 'h3'; text: string }
  | { kind: 'steps'; items: string[] }
  | { kind: 'list'; items: { term?: string; text: string }[] }
  | { kind: 'note'; title: string; text: string }
  | { kind: 'table'; head: string[]; rows: string[][] }
  | { kind: 'flow'; items: { title: string; text: string }[] }
  | { kind: 'faq'; items: { q: string; a: string }[] }

export interface DocSection {
  id: string
  title: string
  blocks: DocBlock[]
}

export interface DocsContent {
  lang: Lang
  metaTitle: string
  metaDescription: string
  eyebrow: string
  title: string
  status: string
  lead: string
  tocLabel: string
  sections: DocSection[]
  back: string
  homeHref: string
  privacyLabel: string
  privacyHref: string
  switchLabel: string
  switchTo: string
  // Own path (defaults to /docs or /es/docs) and an optional link to the companion page.
  href?: string
  moreLabel?: string
  moreHref?: string
}

// Keep both languages in step. Remove `status` (set it to '') when iCloud sharing ships (ADR 0040 in the app repo).
export const docs: Record<Lang, DocsContent> = {
  es: {
    lang: 'es',
    metaTitle: 'Sincronizar y compartir con iCloud · Documentación · KovaKey',
    metaDescription:
      'Cómo usar Google Drive e iCloud a la vez en KovaKey y compartir una bóveda de iPhone a iPhone sin contraseña.',
    eyebrow: 'Documentación',
    title: 'Sincronizar y compartir con iCloud',
    status: 'Próximamente',
    lead: 'Usa Google Drive, iCloud o, con Premium, los dos a la vez. Comparte una bóveda de iPhone a iPhone con una invitación de iCloud, sin inventar ni enviar contraseñas.',
    tocLabel: 'En esta guía',
    back: 'Volver a KovaKey',
    homeHref: '/es',
    privacyLabel: 'Política de privacidad',
    privacyHref: '/es/privacidad',
    switchLabel: 'English',
    switchTo: '/docs',
    moreLabel: 'Cómo funciona iCloud y cómo verificarlo',
    moreHref: '/es/docs/icloud',
    sections: [
      {
        id: 'donde',
        title: 'Dónde vive cada bóveda',
        blocks: [
          {
            kind: 'p',
            text: 'En Ajustes › Sync puedes tener Google Drive e iCloud conectados al mismo tiempo (con Premium; gratis, una sola nube). Cada bóveda vive en un solo lugar.',
          },
          {
            kind: 'list',
            items: [
              {
                term: 'Tu bóveda personal',
                text: 'se sincroniza con uno solo: Desactivado, Google Drive o iCloud. Nunca se escribe en dos sitios a la vez.',
              },
              {
                term: 'Cada bóveda compartida',
                text: 'elige su lugar al crearla y lo conserva siempre. Puedes tener tu bóveda personal en Google Drive y compartir otra por iCloud.',
              },
            ],
          },
          { kind: 'p', text: 'En Bóvedas, cada fila indica dónde vive: «Google Drive» o «iCloud».' },
          {
            kind: 'table',
            head: ['', 'Google Drive', 'iCloud'],
            rows: [
              ['Dispositivos', 'iPhone, iPad, Mac, Windows y navegador', 'Solo iPhone, iPad y Mac'],
              ['Invitar a alguien', 'Por correo electrónico', 'Mensajes, Mail o AirDrop'],
              ['Contraseña de la bóveda compartida', 'Sí, la envías tú por otro medio', 'No hace falta'],
              ['Cuenta necesaria', 'Cuenta de Google', 'Cuenta de Apple con iCloud'],
              ['Qué ve el proveedor', 'Solo archivos cifrados', 'Solo archivos cifrados'],
            ],
          },
        ],
      },
      {
        id: 'activar',
        title: 'Sincronizar tu bóveda personal con iCloud',
        blocks: [
          { kind: 'p', text: 'Necesitas haber iniciado sesión en iCloud en los Ajustes del dispositivo.' },
          {
            kind: 'steps',
            items: [
              'Abre Ajustes › Sync.',
              'En «La bóveda personal se sincroniza con», elige iCloud.',
              'Confirma con Usar iCloud. Tu bóveda se sube cifrada a iCloud y aparece en tus otros dispositivos Apple con la misma cuenta.',
            ],
          },
          {
            kind: 'note',
            title: 'Si usas KovaKey en Windows o en el navegador',
            text: 'deja tu bóveda personal en Google Drive: esas versiones no pueden abrir iCloud. Igual puedes compartir bóvedas por iCloud con otras personas.',
          },
          {
            kind: 'p',
            text: 'Para sincronizar al momento, toca Sincronizar ahora. Debajo verás la hora de la última sincronización.',
          },
        ],
      },
      {
        id: 'cambiar',
        title: 'Cambiar de proveedor o desconectar',
        blocks: [
          {
            kind: 'list',
            items: [
              {
                term: 'Cambiar de proveedor:',
                text: 'elige otra opción en «La bóveda personal se sincroniza con». KovaKey te pide confirmación. La bóveda de tu dispositivo no cambia, y la copia en el lugar anterior se conserva, no se borra.',
              },
              {
                term: 'Desconectar:',
                text: 'Google Drive e iCloud tienen cada uno su fila (Conectado · ✓ Activado) y su botón Desconectar. Antes de desconectar, KovaKey te pide confirmación.',
              },
            ],
          },
        ],
      },
      {
        id: 'crear',
        title: 'Crear una bóveda compartida en iCloud',
        blocks: [
          {
            kind: 'steps',
            items: [
              'Ve a Bóvedas y toca +.',
              'Elige Compartida y luego Crear nueva.',
              'En «Guardarla en», elige iCloud. Si tu bóveda personal ya usa iCloud, viene preseleccionado.',
              'Escribe un nombre, por ejemplo «Familia», y toca Crear bóveda. No tienes que inventar ninguna contraseña.',
            ],
          },
          {
            kind: 'note',
            title: 'No se puede mover después.',
            text: 'Una bóveda compartida en iCloud se queda en iCloud. Si alguien con quien quieres compartir usa Windows o el navegador, créala en Google Drive.',
          },
        ],
      },
      {
        id: 'invitar',
        title: 'Invitar a alguien',
        blocks: [
          {
            kind: 'steps',
            items: [
              'Abre la bóveda compartida y toca Compartir.',
              'Toca Invitar con iCloud…. Se abre la hoja para compartir de tu iPhone.',
              'Envía la invitación por Mensajes, Mail o AirDrop.',
            ],
          },
          {
            kind: 'p',
            text: 'Solo pueden entrar las personas que invitas, y pueden ver y editar el contenido. No hay contraseña que enviar: cada persona abre la bóveda con su propio KovaKey.',
          },
        ],
      },
      {
        id: 'unirse',
        title: 'Unirse a una bóveda (quien recibe)',
        blocks: [
          {
            kind: 'steps',
            items: [
              'Toca la invitación que te llegó. Se abre KovaKey; si está bloqueado, desbloquéalo primero.',
              'Verás quién la compartió y dónde está guardada. Toca Unirme a la bóveda. No tienes que escribir nada.',
              'Solo la primera vez, la bóveda aparece como «Esperando el dispositivo de Ana». El KovaKey de alguien que ya está en la bóveda te da acceso en cuanto su iPhone o Mac tiene conexión, normalmente en segundos. Cuando esté lista se abre sola y recibes un aviso.',
            ],
          },
          {
            kind: 'p',
            text: 'A partir de ahí la bóveda aparece en todos tus dispositivos Apple con la misma cuenta, sin pasos extra.',
          },
          {
            kind: 'note',
            title: 'Únete solo a bóvedas de personas que conoces.',
            text: 'Quien está en una bóveda compartida puede ver y cambiar lo que hay en ella.',
          },
        ],
      },
      {
        id: 'personas',
        title: 'Gestionar personas',
        blocks: [
          {
            kind: 'p',
            text: 'En la bóveda, toca Editar. En Personas con acceso verás a cada una con su nombre de cuenta de Apple y su estado:',
          },
          {
            kind: 'list',
            items: [
              { term: 'Unida:', text: 'ya puede abrir la bóveda.' },
              { term: 'Obteniendo acceso…:', text: 'aceptó la invitación y espera la primera vez.' },
              { term: 'Invitada · aún no se une:', text: 'todavía no abrió la invitación.' },
            ],
          },
          { kind: 'p', text: 'Para invitar a más gente, toca Invitar con iCloud….' },
          { kind: 'h3', text: 'Quitar a alguien' },
          { kind: 'steps', items: ['Toca la ✕ junto a su nombre.', 'Confirma con Quitar.'] },
          {
            kind: 'p',
            text: 'Esa persona deja de poder abrir la bóveda al instante en todos sus dispositivos, y KovaKey cambia la llave de la bóveda para el resto. Lo que ya vio no se puede borrar de su memoria ni de sus capturas, así que cambia las contraseñas guardadas en esa bóveda.',
          },
        ],
      },
      {
        id: 'borrar',
        title: 'Eliminar o salir de una bóveda',
        blocks: [
          {
            kind: 'list',
            items: [
              {
                term: 'Eliminar para todos',
                text: '(solo quien la creó): borra la bóveda de iCloud y nadie más puede abrirla. No se puede deshacer, y KovaKey lo pregunta antes.',
              },
              {
                term: 'Quitar de este dispositivo',
                text: '(quien fue invitado): sales de la bóveda y deja de aparecer en tus dispositivos.',
              },
            ],
          },
        ],
      },
      {
        id: 'seguridad',
        title: 'Cómo se mantiene privada',
        blocks: [
          { kind: 'p', text: 'KovaKey no tiene servidores propios. iCloud solo guarda archivos cifrados que Apple no puede leer.' },
          {
            kind: 'flow',
            items: [
              {
                title: 'Tu KovaKey',
                text: 'Cada persona tiene un par de llaves. La privada vive dentro de su bóveda personal, protegida por su contraseña maestra.',
              },
              {
                title: 'iCloud',
                text: 'Guarda la bóveda compartida cifrada y, para cada persona, la llave de la bóveda cerrada con la llave pública de esa persona.',
              },
              {
                title: 'Su KovaKey',
                text: 'Solo su llave privada, protegida por su contraseña maestra, abre su copia de la llave de la bóveda.',
              },
            ],
          },
          {
            kind: 'list',
            items: [
              {
                term: 'Sin contraseña compartida.',
                text: 'No hay nada que se filtre por un chat, se anote en un papel o se pueda adivinar.',
              },
              {
                term: 'Tu cuenta de Apple no basta.',
                text: 'Aunque alguien entrara en tu cuenta de Apple, para abrir la bóveda le faltaría tu contraseña maestra de KovaKey.',
              },
              { term: 'Quitar a alguien cambia la llave', text: 'de la bóveda para los demás.' },
              {
                term: 'Qué ve Apple:',
                text: 'que existe una bóveda compartida, su nombre (aparece en la invitación), quiénes participan y archivos cifrados. Nunca su contenido.',
              },
              {
                term: 'En qué confiamos:',
                text: 'en que iCloud identifica correctamente a las personas que invitaste, igual que confías en él para entregar la invitación. Más adelante añadiremos un código de seguridad que dos personas podrán comparar en persona.',
              },
            ],
          },
        ],
      },
      {
        id: 'preguntas',
        title: 'Preguntas frecuentes',
        blocks: [
          {
            kind: 'faq',
            items: [
              {
                q: '¿Puedo usar Google Drive e iCloud a la vez?',
                a: 'Sí, con Premium (gratis, una sola nube). Puedes tener los dos conectados. Tu bóveda personal usa uno de ellos, y cada bóveda compartida usa el suyo.',
              },
              {
                q: '¿Funciona en Windows, en el navegador o en Android?',
                a: 'No. iCloud funciona en iPhone, iPad y Mac. Para compartir con alguien que use Windows o el navegador, crea la bóveda en Google Drive.',
              },
              {
                q: '¿Por qué no me pide contraseña una bóveda de iCloud?',
                a: 'Porque cada persona la abre con su propia llave, que está guardada en su bóveda personal. Las bóvedas compartidas en Google Drive sí usan contraseña por ahora.',
              },
              {
                q: 'Me uní y dice «Esperando…». ¿Qué hago?',
                a: 'Nada. Pasa solo la primera vez: alguien que ya está en la bóveda tiene que tener su iPhone o Mac encendido y con conexión. Si tarda, pídele que abra KovaKey.',
              },
              {
                q: '¿Puedo mover una bóveda compartida de iCloud a Google Drive?',
                a: 'No. Se elige al crearla. Puedes crear otra en Google Drive y copiar en ella los elementos.',
              },
              {
                q: '¿Ocupa espacio de mi iCloud?',
                a: 'Sí. La bóveda personal ocupa espacio en tu iCloud, y cada bóveda compartida en el iCloud de quien la creó. Las bóvedas compartidas tienen un límite de 25 MB de adjuntos.',
              },
              {
                q: 'Perdí mi iPhone. ¿Pierdo el acceso a las bóvedas compartidas?',
                a: 'No. Tu llave viaja dentro de tu bóveda personal: al recuperarla en otro dispositivo, con tu contraseña maestra o tu clave de recuperación, vuelves a tener acceso.',
              },
              {
                q: '¿Las bóvedas compartidas funcionan sin conexión?',
                a: 'No. Por seguridad, las bóvedas compartidas no se guardan en el dispositivo: cada vez que las abres se descargan, y necesitas conexión.',
              },
            ],
          },
        ],
      },
    ],
  },
  en: {
    lang: 'en',
    metaTitle: 'Sync and share with iCloud · Docs · KovaKey',
    metaDescription:
      'How to use Google Drive and iCloud together in KovaKey and share a vault from iPhone to iPhone with no password.',
    eyebrow: 'Docs',
    title: 'Sync and share with iCloud',
    status: 'Coming soon',
    lead: 'Use Google Drive, iCloud or, with Premium, both at once. Share a vault from iPhone to iPhone with an iCloud invitation, with no password to invent or send.',
    tocLabel: 'In this guide',
    back: 'Back to KovaKey',
    homeHref: '/',
    privacyLabel: 'Privacy policy',
    privacyHref: '/privacy',
    switchLabel: 'Español',
    switchTo: '/es/docs',
    moreLabel: 'How iCloud works and how to verify it',
    moreHref: '/docs/icloud',
    sections: [
      {
        id: 'where',
        title: 'Where each vault lives',
        blocks: [
          {
            kind: 'p',
            text: 'In Settings › Sync you can have Google Drive and iCloud connected at the same time (with Premium; on Free, one cloud). Each vault lives in one place only.',
          },
          {
            kind: 'list',
            items: [
              {
                term: 'Your personal vault',
                text: 'syncs with one of them: Off, Google Drive or iCloud. It never writes to two places.',
              },
              {
                term: 'Each shared vault',
                text: 'picks its place when you create it and keeps it. Your personal vault can be on Google Drive while you share another one through iCloud.',
              },
            ],
          },
          { kind: 'p', text: 'In Vaults, each row says where it lives: “Google Drive” or “iCloud”.' },
          {
            kind: 'table',
            head: ['', 'Google Drive', 'iCloud'],
            rows: [
              ['Devices', 'iPhone, iPad, Mac, Windows and browser', 'iPhone, iPad and Mac only'],
              ['Inviting someone', 'By email', 'Messages, Mail or AirDrop'],
              ['Shared vault password', 'Yes, you send it separately', 'Not needed'],
              ['Account needed', 'Google account', 'Apple Account with iCloud'],
              ['What the provider sees', 'Encrypted files only', 'Encrypted files only'],
            ],
          },
        ],
      },
      {
        id: 'turn-on',
        title: 'Sync your personal vault with iCloud',
        blocks: [
          { kind: 'p', text: "You need to be signed in to iCloud in the device's Settings." },
          {
            kind: 'steps',
            items: [
              'Open Settings › Sync.',
              'Under “Personal vault syncs with”, choose iCloud.',
              'Confirm with Use iCloud. Your vault is uploaded encrypted to iCloud and shows up on your other Apple devices signed in to the same account.',
            ],
          },
          {
            kind: 'note',
            title: 'If you use KovaKey on Windows or in the browser,',
            text: "keep your personal vault on Google Drive: those versions can't open iCloud. You can still share vaults through iCloud with other people.",
          },
          { kind: 'p', text: 'To sync right away, tap Sync now. The time of the last sync is shown below it.' },
        ],
      },
      {
        id: 'switch',
        title: 'Switch provider or disconnect',
        blocks: [
          {
            kind: 'list',
            items: [
              {
                term: 'Switch provider:',
                text: "pick another option under “Personal vault syncs with”. KovaKey asks first. The vault on your device doesn't change, and the copy in the old place is kept, not deleted.",
              },
              {
                term: 'Disconnect:',
                text: 'Google Drive and iCloud each have their own row (Connected · ✓ On) and a Disconnect button. KovaKey asks before disconnecting.',
              },
            ],
          },
        ],
      },
      {
        id: 'create',
        title: 'Create a shared vault in iCloud',
        blocks: [
          {
            kind: 'steps',
            items: [
              'Go to Vaults and tap +.',
              'Choose Shared, then Create new.',
              "Under “Store it in”, choose iCloud. It's preselected if your personal vault already uses iCloud.",
              "Type a name, for example “Family”, and tap Create vault. There's no password to invent.",
            ],
          },
          {
            kind: 'note',
            title: "It can't be moved later.",
            text: 'A shared vault in iCloud stays in iCloud. If someone you want to share with uses Windows or the browser, create it on Google Drive instead.',
          },
        ],
      },
      {
        id: 'invite',
        title: 'Invite someone',
        blocks: [
          {
            kind: 'steps',
            items: [
              'Open the shared vault and tap Share.',
              "Tap Invite with iCloud…. Your iPhone's share sheet opens.",
              'Send the invitation through Messages, Mail or AirDrop.',
            ],
          },
          {
            kind: 'p',
            text: "Only the people you invite can join, and they can see and edit what's in it. There's no password to send: each person opens it with their own KovaKey.",
          },
        ],
      },
      {
        id: 'join',
        title: 'Join a vault (the person invited)',
        blocks: [
          {
            kind: 'steps',
            items: [
              "Tap the invitation you received. KovaKey opens; if it's locked, unlock it first.",
              "You'll see who shared it and where it's stored. Tap Join vault. Nothing to type.",
              "First time only: the vault shows as “Waiting for Ana's device”. The KovaKey of someone already in the vault gives you access as soon as their iPhone or Mac is online, usually within seconds. It then opens on its own and you get a notice.",
            ],
          },
          {
            kind: 'p',
            text: 'From then on the vault appears on all your Apple devices signed in to the same account, with no extra steps.',
          },
          {
            kind: 'note',
            title: 'Only join vaults from people you know.',
            text: "Anyone in a shared vault can see and change what's in it.",
          },
        ],
      },
      {
        id: 'people',
        title: 'Manage people',
        blocks: [
          {
            kind: 'p',
            text: "In the vault, tap Edit. Under People with access you'll see each person's Apple Account name and status:",
          },
          {
            kind: 'list',
            items: [
              { term: 'Joined:', text: 'can open the vault.' },
              { term: 'Getting access…:', text: 'accepted the invitation and is waiting for the first time.' },
              { term: "Invited · hasn't joined yet:", text: "hasn't opened the invitation yet." },
            ],
          },
          { kind: 'p', text: 'To invite more people, tap Invite with iCloud….' },
          { kind: 'h3', text: 'Remove someone' },
          { kind: 'steps', items: ['Tap the ✕ next to their name.', 'Confirm with Remove.'] },
          {
            kind: 'p',
            text: "They can no longer open the vault, right away and on every device, and KovaKey changes the vault's key for everyone else. What they already saw can't be taken back from their memory or screenshots, so change the passwords stored in that vault.",
          },
        ],
      },
      {
        id: 'delete',
        title: 'Delete or leave a vault',
        blocks: [
          {
            kind: 'list',
            items: [
              {
                term: 'Delete for everyone',
                text: "(only the person who created it): deletes the vault from iCloud and nobody else can open it. It can't be undone, and KovaKey asks first.",
              },
              {
                term: 'Remove from this device',
                text: '(people invited): you leave the vault and it stops showing on your devices.',
              },
            ],
          },
        ],
      },
      {
        id: 'security',
        title: 'How it stays private',
        blocks: [
          { kind: 'p', text: "KovaKey has no servers of its own. iCloud only stores encrypted files that Apple can't read." },
          {
            kind: 'flow',
            items: [
              {
                title: 'Your KovaKey',
                text: 'Each person has a key pair. The private key lives inside their personal vault, protected by their master password.',
              },
              {
                title: 'iCloud',
                text: "Stores the encrypted shared vault and, for each person, the vault's key locked with that person's public key.",
              },
              {
                title: 'Their KovaKey',
                text: "Only their private key, protected by their master password, opens their copy of the vault's key.",
              },
            ],
          },
          {
            kind: 'list',
            items: [
              { term: 'No shared password.', text: 'Nothing to leak through a chat, write on paper or guess.' },
              {
                term: "Your Apple Account isn't enough.",
                text: 'Even if someone got into your Apple Account, they would still need your KovaKey master password to open the vault.',
              },
              { term: "Removing someone changes the vault's key", text: 'for everyone else.' },
              {
                term: 'What Apple can see:',
                text: 'that a shared vault exists, its name (it appears in the invitation), who is in it, and encrypted files. Never its contents.',
              },
              {
                term: 'What we rely on:',
                text: "iCloud correctly identifying the people you invited, the same way you rely on it to deliver the invitation. We'll add a security code that two people can compare in person.",
              },
            ],
          },
        ],
      },
      {
        id: 'faq',
        title: 'FAQ',
        blocks: [
          {
            kind: 'faq',
            items: [
              {
                q: 'Can I use Google Drive and iCloud at the same time?',
                a: 'Yes, with Premium (on Free, one cloud). You can have both connected. Your personal vault uses one of them, and each shared vault uses its own.',
              },
              {
                q: 'Does it work on Windows, in the browser or on Android?',
                a: 'No. iCloud works on iPhone, iPad and Mac. To share with someone on Windows or the browser, create the vault on Google Drive.',
              },
              {
                q: "Why doesn't an iCloud vault ask for a password?",
                a: 'Because each person opens it with their own key, kept in their personal vault. Shared vaults on Google Drive still use a password for now.',
              },
              {
                q: 'I joined and it says “Waiting…”. What do I do?',
                a: 'Nothing. It only happens the first time: someone already in the vault needs their iPhone or Mac on and online. If it takes a while, ask them to open KovaKey.',
              },
              {
                q: 'Can I move a shared vault from iCloud to Google Drive?',
                a: "No. It's chosen when you create it. You can create another one on Google Drive and copy the items into it.",
              },
              {
                q: 'Does it use my iCloud storage?',
                a: 'Yes. Your personal vault uses your iCloud storage, and each shared vault uses the iCloud storage of the person who created it. Shared vaults have a 25 MB limit for attachments.',
              },
              {
                q: 'I lost my iPhone. Do I lose access to shared vaults?',
                a: 'No. Your key travels inside your personal vault: once you restore it on another device, with your master password or Recovery Key, you have access again.',
              },
              {
                q: 'Do shared vaults work offline?',
                a: "No. For safety, shared vaults are not stored on the device: each time you open one it's downloaded, so you need a connection.",
              },
            ],
          },
        ],
      },
    ],
  },
}
