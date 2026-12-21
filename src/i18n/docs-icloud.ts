import type { DocsContent } from './docs'

// Companion to docs.ts: how iCloud sharing works under the hood, how to check that the vault is really stored,
// and the security model (ADR 0040 in the app repo). Keep both languages in step.
// Remove `status` (set it to '') when iCloud sharing ships.
export const docsICloud: Record<'es' | 'en', DocsContent> = {
  es: {
    lang: 'es',
    href: '/es/docs/icloud',
    metaTitle: 'Cómo funciona iCloud y cómo verificarlo · Documentación · KovaKey',
    metaDescription:
      'Dónde guarda KovaKey tu bóveda en iCloud, cómo comprobar que de verdad se está guardando y cómo protege el cifrado las bóvedas compartidas.',
    eyebrow: 'Documentación',
    title: 'Cómo funciona iCloud y cómo verificarlo',
    status: 'Compartir: próximamente',
    lead: 'Dónde guarda KovaKey tu bóveda en iCloud, cómo comprobar que de verdad se está guardando y qué protege el cifrado cuando compartes con otra persona.',
    tocLabel: 'En esta guía',
    back: 'Volver a KovaKey',
    homeHref: '/es',
    privacyLabel: 'Política de privacidad',
    privacyHref: '/es/privacidad',
    switchLabel: 'English',
    switchTo: '/docs/icloud',
    moreLabel: 'Guía: sincronizar y compartir con iCloud',
    moreHref: '/es/docs',
    sections: [
      {
        id: 'donde',
        title: 'Dónde se guarda tu bóveda',
        blocks: [
          {
            kind: 'p',
            text: 'KovaKey usa CloudKit, el almacenamiento de datos de apps de Apple, dentro de tu cuenta de iCloud. KovaKey no tiene servidores propios: el archivo va de tu dispositivo directo a tu iCloud.',
          },
          {
            kind: 'list',
            items: [
              {
                term: 'Bóveda personal:',
                text: 'un archivo cifrado en tu base de datos privada de iCloud. Solo tu cuenta de Apple puede acceder a esa base.',
              },
              {
                term: 'Bóveda compartida:',
                text: 'un archivo cifrado propio, en el iCloud de quien la creó, compartido solo con las personas que invitó.',
              },
            ],
          },
          {
            kind: 'note',
            title: 'No la busques en iCloud Drive.',
            text: 'La bóveda no aparece en la app Archivos ni en iCloud.com › Drive, porque no es un archivo de Drive. Que no esté ahí es lo normal, no una falla.',
          },
          {
            kind: 'p',
            text: 'Lo que se sube es siempre texto cifrado. Los títulos, usuarios, contraseñas, notas y adjuntos de tus elementos salen del dispositivo ya cifrados.',
          },
        ],
      },
      {
        id: 'verificar',
        title: 'Cómo comprobar que se está guardando',
        blocks: [
          { kind: 'p', text: 'Hazlo en este orden: del más rápido al más concluyente.' },
          { kind: 'h3', text: '1. Estado dentro de KovaKey' },
          {
            kind: 'steps',
            items: [
              'Abre Ajustes › Sync.',
              'En iCloud debe decir Conectado y la fila de la bóveda debe indicar «Respaldada en iCloud».',
              'Toca Sincronizar ahora. Verás las fases «Comprobando iCloud…», «Subiendo bóveda cifrada…» y, al terminar, «Última copia» con la hora actual.',
            ],
          },
          {
            kind: 'p',
            text: 'Si dice «Esperando la primera copia», aún no ha terminado de subir: espera unos segundos y vuelve a mirar. Si dice «Falló», toca Reintentar y lee el motivo (tabla de abajo).',
          },
          { kind: 'h3', text: '2. Estado en los Ajustes de Apple' },
          {
            kind: 'p',
            text: 'En el iPhone: Ajustes › tu nombre › iCloud › Gestionar almacenamiento (o «Almacenamiento de la cuenta»). En el Mac: Ajustes del Sistema › tu nombre › iCloud › Gestionar. Ahí puede aparecer KovaKey con el espacio que ocupa. Es solo una pista: no muestra archivos ni contenido, y Apple puede tardar en actualizar la cifra.',
          },
          { kind: 'h3', text: '3. La prueba definitiva: otro dispositivo' },
          {
            kind: 'steps',
            items: [
              'En otro iPhone, iPad o Mac con la misma cuenta de Apple, instala KovaKey.',
              'Elige restaurar desde iCloud e introduce tu contraseña maestra.',
              'Tu bóveda aparece con tus elementos. Si aparece, la copia existe y se puede abrir.',
            ],
          },
          {
            kind: 'note',
            title: 'Haz esta prueba antes de borrar nada.',
            text: 'Y guarda tu Clave de recuperación fuera del dispositivo. Si pierdes la contraseña maestra, es lo único que abre la bóveda: nosotros no podemos recuperarla.',
          },
          { kind: 'h3', text: 'Si compartes una bóveda' },
          {
            kind: 'steps',
            items: [
              'En Bóvedas, abre la bóveda compartida y toca Editar. En «Personas con acceso» la otra persona debe aparecer como «Se unió».',
              'Añade un elemento de prueba desde tu dispositivo.',
              'Ábrelo desde el dispositivo de la otra persona. Si lo ve, la bóveda compartida se está guardando y sincronizando.',
            ],
          },
          { kind: 'h3', text: 'Mensajes de error' },
          {
            kind: 'table',
            head: ['Mensaje', 'Qué significa', 'Qué hacer'],
            rows: [
              [
                'iCloud no está disponible. Inicia sesión en iCloud en este dispositivo.',
                'No hay sesión de Apple en este dispositivo.',
                'Ajustes › tu nombre: inicia sesión y activa iCloud.',
              ],
              [
                'Sin conexión con iCloud.',
                'No hay internet o iCloud no responde.',
                'Revisa la conexión y toca Reintentar. No se pierde nada.',
              ],
              [
                'Tu almacenamiento de iCloud está lleno.',
                'No hay espacio para subir.',
                'Libera espacio o amplía tu plan de iCloud.',
              ],
              [
                'iCloud está limitando las solicitudes.',
                'Muchas operaciones seguidas.',
                'Espera unos minutos.',
              ],
              [
                'Otro dispositivo siguió cambiando la bóveda.',
                'Dos dispositivos guardaron a la vez.',
                'Reintenta: KovaKey fusiona los cambios solo.',
              ],
              [
                'Desbloquea tu bóveda para sincronizar.',
                'La bóveda está bloqueada.',
                'Desbloquéala con tu contraseña maestra.',
              ],
            ],
          },
        ],
      },
      {
        id: 'compartir',
        title: 'Cómo funciona compartir, paso a paso',
        blocks: [
          {
            kind: 'p',
            text: 'Una bóveda compartida es un archivo aparte con su propia clave de datos aleatoria. Nunca reutiliza la clave de tu bóveda personal.',
          },
          {
            kind: 'steps',
            items: [
              'Creas la bóveda. Tu KovaKey genera una clave de datos aleatoria, cifra la bóveda y la sube a una zona propia de tu iCloud.',
              'Invitas. La invitación de iCloud (Mensajes, Mail o AirDrop) da acceso a esa zona solo a quien invitas.',
              'La otra persona acepta. Su KovaKey publica su clave pública (un dato que no sirve para abrir nada por sí solo).',
              'Un dispositivo que ya tiene acceso cierra el círculo: bloquea la clave de datos con la clave pública de la persona nueva y la deja en iCloud. Suele tardar segundos.',
              'La otra persona abre su copia de la clave de datos con su clave privada, que vive dentro de su bóveda personal, protegida por su contraseña maestra.',
            ],
          },
          {
            kind: 'p',
            text: 'Por eso no hay contraseña que inventar ni enviar. Mientras llega el paso 4, la otra persona ve «Esperando el dispositivo de Ana». Ocurre solo la primera vez.',
          },
          {
            kind: 'flow',
            items: [
              {
                title: 'Tu KovaKey',
                text: 'Cifra la bóveda con su clave de datos y bloquea esa clave para cada persona con su clave pública.',
              },
              {
                title: 'iCloud',
                text: 'Guarda el archivo cifrado, las claves públicas y las claves de datos ya bloqueadas. Nada de eso se puede abrir en iCloud.',
              },
              {
                title: 'Su KovaKey',
                text: 'Solo su clave privada, protegida por su contraseña maestra, abre su copia de la clave de datos.',
              },
            ],
          },
          { kind: 'h3', text: 'Cuando alguien guarda a la vez que otro' },
          {
            kind: 'p',
            text: 'Cada guardado comprueba que nadie haya cambiado el archivo antes. Si dos personas guardan a la vez, KovaKey descarga la otra versión, la fusiona elemento por elemento (gana el cambio más reciente de cada uno, y el historial de contraseñas se conserva) y vuelve a guardar. Los borrados se registran para que no «resuciten».',
          },
        ],
      },
      {
        id: 'cifrado',
        title: 'El cifrado, en detalle',
        blocks: [
          { kind: 'p', text: 'Solo usamos primitivas estándar y auditadas. No inventamos criptografía.' },
          {
            kind: 'table',
            head: ['Qué protege', 'Con qué'],
            rows: [
              ['Contenido de la bóveda', 'AES-256-GCM con una clave de datos aleatoria de 256 bits por bóveda.'],
              [
                'Tu contraseña maestra',
                'Argon2id la convierte en una clave que bloquea la clave de datos. La contraseña no se guarda en ninguna parte.',
              ],
              ['Clave de recuperación', 'Bloquea por separado la misma clave de datos. Es la única forma de recuperar sin la contraseña.'],
              [
                'Clave de datos entre personas',
                'HPKE (RFC 9180) en modo autenticado: X25519, HKDF-SHA256 y AES-256-GCM. Cada bloqueo queda atado a la bóveda y a quién lo hizo.',
              ],
              ['Tu clave privada', 'Vive dentro de tu bóveda personal cifrada. Nunca sale del dispositivo en claro ni viaja a iCloud.'],
              ['Biometría', 'Solo desbloquea una clave guardada en el llavero de tu dispositivo. Nunca guarda tu contraseña maestra.'],
            ],
          },
          { kind: 'h3', text: 'Protecciones contra manipulación' },
          {
            kind: 'list',
            items: [
              {
                term: 'Solo remitentes de confianza:',
                text: 'una clave de datos recibida solo se acepta si la bloqueó una clave de un miembro conocido. Quien solo puede escribir en la zona no puede colar una clave falsa.',
              },
              {
                term: 'Sin marcha atrás:',
                text: 'KovaKey rechaza una versión de la clave más antigua que la última que abrió, así nadie te devuelve a una clave que una persona expulsada todavía conoce.',
              },
              {
                term: 'Sin secretos en registros:',
                text: 'ni claves, ni contraseñas, ni nombres de bóveda se escriben en registros o informes de fallos. No hay analítica ni telemetría.',
              },
              {
                term: 'Bóvedas compartidas solo en memoria:',
                text: 'no se guardan en el dispositivo; se descargan y descifran cada vez que las abres, y se borran de memoria al bloquear.',
              },
            ],
          },
        ],
      },
      {
        id: 've-apple',
        title: 'Qué puede ver Apple y qué puedes ver tú',
        blocks: [
          {
            kind: 'table',
            head: ['', 'Puede ver', 'No puede ver'],
            rows: [
              [
                'Apple (iCloud)',
                'Que existe una bóveda compartida, su nombre (aparece en la invitación), quién participa, tamaños y fechas, y archivos cifrados.',
                'Elementos, contraseñas, notas, adjuntos ni ninguna clave privada.',
              ],
              [
                'KovaKey (nosotros)',
                'Nada. No operamos servidores ni podemos leer tu base de iCloud.',
                'Cualquier dato tuyo.',
              ],
              [
                'Alguien con tu cuenta de Apple',
                'Los archivos cifrados.',
                'El contenido, sin tu contraseña maestra.',
              ],
              [
                'Una persona con la que compartes',
                'Todo lo que hay en esa bóveda compartida, y puede editarlo.',
                'Tu bóveda personal ni otras bóvedas.',
              ],
            ],
          },
        ],
      },
      {
        id: 'quitar',
        title: 'Si quitas a alguien',
        blocks: [
          {
            kind: 'steps',
            items: [
              'Se le quita de la invitación de iCloud: pierde el acceso al archivo de inmediato, en todos sus dispositivos.',
              'Se borran sus claves publicadas y las claves de datos bloqueadas para él.',
              'KovaKey cambia la clave de datos de la bóveda, la vuelve a cifrar y la bloquea de nuevo solo para quienes se quedan.',
            ],
          },
          {
            kind: 'note',
            title: 'Lo que ya vio, no se puede borrar.',
            text: 'Mientras tuvo acceso pudo copiar datos o hacer capturas. Cambia las contraseñas guardadas en esa bóveda.',
          },
        ],
      },
      {
        id: 'limites',
        title: 'Límites que conviene conocer',
        blocks: [
          {
            kind: 'list',
            items: [
              {
                term: 'Confías en iCloud para identificar a las personas.',
                text: 'Si Apple, o alguien que la comprometiera, cambiara la clave pública de una persona antes de que la bloqueen, podría interponerse. Es la misma confianza que ya depositas en iCloud al entregar la invitación. Añadiremos un código de seguridad que dos personas podrán comparar en persona.',
              },
              {
                term: 'Cualquier miembro tiene poder total en esa bóveda:',
                text: 'puede leer, cambiar y dar acceso a quien se una. Comparte solo con personas de confianza.',
              },
              {
                term: 'Si te roban la clave privada,',
                text: 'que vive dentro de tu bóveda protegida por tu contraseña maestra, podrían fabricar claves que parezcan hechas por ti. Por eso la contraseña maestra debe ser larga y única.',
              },
              {
                term: 'Solo Apple:',
                text: 'iCloud funciona en iPhone, iPad y Mac. Para compartir con alguien en Windows o navegador, usa Google Drive.',
              },
              {
                term: 'Sin conexión:',
                text: 'las bóvedas compartidas no se guardan en el dispositivo, así que necesitas internet para abrirlas.',
              },
            ],
          },
        ],
      },
      {
        id: 'preguntas',
        title: 'Preguntas',
        blocks: [
          {
            kind: 'faq',
            items: [
              {
                q: '¿Por qué no veo mi bóveda en Archivos ni en iCloud.com?',
                a: 'Porque KovaKey usa CloudKit, no iCloud Drive. Es lo esperado. Para comprobarla usa Ajustes › Sync o restaura en otro dispositivo.',
              },
              {
                q: '¿Puede KovaKey o Apple recuperar mi bóveda si olvido la contraseña?',
                a: 'No. Solo tu Clave de recuperación puede. No hay recuperación por correo ni por soporte.',
              },
              {
                q: '¿Qué pasa si iCloud falla mientras guardo?',
                a: 'No se pierde nada: tu bóveda local sigue siendo la fuente de verdad y KovaKey reintenta al volver la conexión. Si una sincronización no se puede completar, el archivo que ya estaba en iCloud no se modifica.',
              },
              {
                q: '¿Qué pasa si desconecto iCloud?',
                a: 'KovaKey deja de respaldar en este dispositivo. Las copias cifradas se quedan en iCloud y puedes volver a conectar cuando quieras.',
              },
              {
                q: '¿El desarrollador puede ver los datos?',
                a: 'No. Apple documenta que el desarrollador no puede leer las bases privadas ni compartidas de CloudKit de los usuarios, y además lo que hay ahí está cifrado con claves que solo tú tienes.',
              },
            ],
          },
        ],
      },
    ],
  },
  en: {
    lang: 'en',
    href: '/docs/icloud',
    metaTitle: 'How iCloud works and how to verify it · Docs · KovaKey',
    metaDescription:
      "Where KovaKey keeps your vault in iCloud, how to check it's really being saved, and how encryption protects shared vaults.",
    eyebrow: 'Docs',
    title: 'How iCloud works and how to verify it',
    status: 'Sharing: coming soon',
    lead: "Where KovaKey keeps your vault in iCloud, how to check it's really being saved, and what the encryption protects when you share with someone.",
    tocLabel: 'In this guide',
    back: 'Back to KovaKey',
    homeHref: '/',
    privacyLabel: 'Privacy policy',
    privacyHref: '/privacy',
    switchLabel: 'Español',
    switchTo: '/es/docs/icloud',
    moreLabel: 'Guide: sync and share with iCloud',
    moreHref: '/docs',
    sections: [
      {
        id: 'where',
        title: 'Where your vault is stored',
        blocks: [
          {
            kind: 'p',
            text: "KovaKey uses CloudKit, Apple's data storage for apps, inside your iCloud account. KovaKey has no servers of its own: the file goes from your device straight to your iCloud.",
          },
          {
            kind: 'list',
            items: [
              {
                term: 'Personal vault:',
                text: 'one encrypted file in your private iCloud database. Only your Apple Account can reach that database.',
              },
              {
                term: 'Shared vault:',
                text: "its own encrypted file, in the iCloud of whoever created it, shared only with the people they invited.",
              },
            ],
          },
          {
            kind: 'note',
            title: "Don't look for it in iCloud Drive.",
            text: "The vault doesn't show in the Files app or in iCloud.com › Drive, because it isn't a Drive file. Not seeing it there is normal, not a failure.",
          },
          {
            kind: 'p',
            text: 'What gets uploaded is always ciphertext. The titles, usernames, passwords, notes and attachments of your items leave the device already encrypted.',
          },
        ],
      },
      {
        id: 'verify',
        title: "How to check it's being saved",
        blocks: [
          { kind: 'p', text: 'Go in this order: from quickest to most conclusive.' },
          { kind: 'h3', text: '1. Status inside KovaKey' },
          {
            kind: 'steps',
            items: [
              'Open Settings › Sync.',
              'Under iCloud it should say Connected, and the vault row should say “Backed up to iCloud”.',
              'Tap Sync now. You will see the phases “Checking iCloud…”, “Uploading encrypted vault…” and, when done, “Last backup” with the current time.',
            ],
          },
          {
            kind: 'p',
            text: 'If it says “Waiting for the first backup”, the upload hasn’t finished: wait a few seconds and look again. If it says “Failed”, tap Try again and read the reason (table below).',
          },
          { kind: 'h3', text: '2. Status in Apple’s Settings' },
          {
            kind: 'p',
            text: 'On iPhone: Settings › your name › iCloud › Manage Storage (or “Account Storage”). On Mac: System Settings › your name › iCloud › Manage. KovaKey may appear there with the space it uses. It is only a hint: it shows no files or content, and Apple can take a while to update the number.',
          },
          { kind: 'h3', text: '3. The conclusive test: another device' },
          {
            kind: 'steps',
            items: [
              'On another iPhone, iPad or Mac signed in to the same Apple Account, install KovaKey.',
              'Choose to restore from iCloud and enter your master password.',
              'Your vault appears with your items. If it does, the copy exists and can be opened.',
            ],
          },
          {
            kind: 'note',
            title: 'Do this test before deleting anything.',
            text: "And keep your Recovery Key somewhere other than the device. If you lose your master password it's the only thing that opens the vault: we can't recover it for you.",
          },
          { kind: 'h3', text: 'If you share a vault' },
          {
            kind: 'steps',
            items: [
              'In Vaults, open the shared vault and tap Edit. Under “People with access” the other person should show as “Joined”.',
              'Add a test item from your device.',
              "Open it from the other person's device. If they see it, the shared vault is being saved and synced.",
            ],
          },
          { kind: 'h3', text: 'Error messages' },
          {
            kind: 'table',
            head: ['Message', 'What it means', 'What to do'],
            rows: [
              [
                "iCloud isn't available. Sign in to iCloud on this device.",
                'This device has no Apple Account signed in.',
                'Settings › your name: sign in and turn on iCloud.',
              ],
              [
                'No connection to iCloud.',
                "No internet, or iCloud isn't answering.",
                'Check your connection and tap Try again. Nothing is lost.',
              ],
              ['Your iCloud storage is full.', 'No room to upload.', 'Free up space or upgrade your iCloud plan.'],
              ['iCloud is limiting requests.', 'Too many operations in a row.', 'Wait a few minutes.'],
              [
                'Another device kept changing the vault.',
                'Two devices saved at the same time.',
                'Try again: KovaKey merges the changes by itself.',
              ],
              ['Unlock your vault to sync.', 'The vault is locked.', 'Unlock it with your master password.'],
            ],
          },
        ],
      },
      {
        id: 'sharing',
        title: 'How sharing works, step by step',
        blocks: [
          {
            kind: 'p',
            text: 'A shared vault is a separate file with its own random data key. It never reuses the key of your personal vault.',
          },
          {
            kind: 'steps',
            items: [
              'You create the vault. Your KovaKey generates a random data key, encrypts the vault and uploads it to a zone of your own iCloud.',
              'You invite. The iCloud invitation (Messages, Mail or AirDrop) gives access to that zone only to the people you invite.',
              'The other person accepts. Their KovaKey publishes their public key (a piece of data that opens nothing by itself).',
              'A device that already has access closes the loop: it locks the data key with the new person’s public key and leaves it in iCloud. This usually takes seconds.',
              'The other person opens their copy of the data key with their private key, which lives inside their personal vault, protected by their master password.',
            ],
          },
          {
            kind: 'p',
            text: "That's why there's no password to invent or send. While step 4 is pending, the other person sees “Waiting for Ana's device”. It only happens the first time.",
          },
          {
            kind: 'flow',
            items: [
              {
                title: 'Your KovaKey',
                text: "Encrypts the vault with its data key and locks that key for each person with their public key.",
              },
              {
                title: 'iCloud',
                text: 'Stores the encrypted file, the public keys and the already-locked data keys. None of it can be opened in iCloud.',
              },
              {
                title: 'Their KovaKey',
                text: 'Only their private key, protected by their master password, opens their copy of the data key.',
              },
            ],
          },
          { kind: 'h3', text: 'When two people save at once' },
          {
            kind: 'p',
            text: "Every save checks that nobody changed the file first. If two people save at once, KovaKey downloads the other version, merges it item by item (the most recent change to each item wins, and password history is kept) and saves again. Deletions are recorded so they don't come back.",
          },
        ],
      },
      {
        id: 'encryption',
        title: 'The encryption, in detail',
        blocks: [
          { kind: 'p', text: "We only use standard, audited primitives. We don't invent cryptography." },
          {
            kind: 'table',
            head: ['What it protects', 'With what'],
            rows: [
              ['Vault content', 'AES-256-GCM with a random 256-bit data key per vault.'],
              [
                'Your master password',
                'Argon2id turns it into a key that locks the data key. The password is stored nowhere.',
              ],
              ['Recovery Key', 'Separately locks the same data key. The only way back in without the password.'],
              [
                'Data key between people',
                'HPKE (RFC 9180) in authenticated mode: X25519, HKDF-SHA256 and AES-256-GCM. Each lock is tied to the vault and to who made it.',
              ],
              [
                'Your private key',
                'Lives inside your encrypted personal vault. It never leaves the device in the clear and never goes to iCloud.',
              ],
              ['Biometrics', 'Only unlock a key kept in your device Keychain. They never store your master password.'],
            ],
          },
          { kind: 'h3', text: 'Protections against tampering' },
          {
            kind: 'list',
            items: [
              {
                term: 'Trusted senders only:',
                text: "a received data key is only accepted if a known member's key locked it. Someone who can merely write to the zone can't slip in a fake key.",
              },
              {
                term: 'No going back:',
                text: 'KovaKey refuses a key version older than the latest one it opened, so nobody can roll you back to a key a removed person still knows.',
              },
              {
                term: 'No secrets in logs:',
                text: 'no keys, passwords or vault names are written to logs or crash reports. There is no analytics or telemetry.',
              },
              {
                term: 'Shared vaults in memory only:',
                text: 'they are not stored on the device; they are downloaded and decrypted each time you open one, and wiped from memory when you lock.',
              },
            ],
          },
        ],
      },
      {
        id: 'who-sees',
        title: 'What Apple can see and what you can see',
        blocks: [
          {
            kind: 'table',
            head: ['', 'Can see', 'Cannot see'],
            rows: [
              [
                'Apple (iCloud)',
                'That a shared vault exists, its name (it appears in the invitation), who is in it, sizes and dates, and encrypted files.',
                'Items, passwords, notes, attachments or any private key.',
              ],
              [
                'KovaKey (us)',
                "Nothing. We don't run servers and can't read your iCloud database.",
                'Any of your data.',
              ],
              [
                'Someone with your Apple Account',
                'The encrypted files.',
                'The content, without your master password.',
              ],
              [
                'A person you share with',
                'Everything in that shared vault, and they can edit it.',
                'Your personal vault or other vaults.',
              ],
            ],
          },
        ],
      },
      {
        id: 'remove',
        title: 'If you remove someone',
        blocks: [
          {
            kind: 'steps',
            items: [
              'They are removed from the iCloud invitation: they lose access to the file at once, on every device.',
              'Their published keys and the data keys locked for them are deleted.',
              "KovaKey changes the vault's data key, re-encrypts it and locks it again only for the people who stay.",
            ],
          },
          {
            kind: 'note',
            title: "What they already saw can't be erased.",
            text: 'While they had access they could copy data or take screenshots. Change the passwords stored in that vault.',
          },
        ],
      },
      {
        id: 'limits',
        title: 'Limits worth knowing',
        blocks: [
          {
            kind: 'list',
            items: [
              {
                term: 'You trust iCloud to identify people.',
                text: "If Apple, or someone who compromised it, swapped a person's public key before the lock is made, they could get in the middle. It is the same trust you already place in iCloud when delivering the invitation. We will add a security code two people can compare in person.",
              },
              {
                term: 'Any member has full power over that vault:',
                text: 'they can read, change and grant access to whoever joins. Share only with people you trust.',
              },
              {
                term: 'If your private key is stolen,',
                text: 'which lives inside your vault protected by your master password, someone could forge keys that look as if you made them. That is why your master password should be long and unique.',
              },
              {
                term: 'Apple only:',
                text: 'iCloud works on iPhone, iPad and Mac. To share with someone on Windows or the browser, use Google Drive.',
              },
              {
                term: 'Offline:',
                text: "shared vaults aren't kept on the device, so you need internet to open them.",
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
                q: "Why can't I see my vault in Files or iCloud.com?",
                a: 'Because KovaKey uses CloudKit, not iCloud Drive. That is expected. To check it, use Settings › Sync or restore on another device.',
              },
              {
                q: 'Can KovaKey or Apple recover my vault if I forget the password?',
                a: 'No. Only your Recovery Key can. There is no recovery by email or by support.',
              },
              {
                q: 'What if iCloud fails while saving?',
                a: "Nothing is lost: your local vault stays the source of truth and KovaKey retries when the connection returns. If a sync can't finish, the file already in iCloud isn't changed.",
              },
              {
                q: 'What happens if I disconnect iCloud?',
                a: 'KovaKey stops backing up on this device. The encrypted copies stay in iCloud and you can reconnect any time.',
              },
              {
                q: 'Can the developer see the data?',
                a: "No. Apple documents that the developer can't read users' private or shared CloudKit databases, and what is there is encrypted with keys only you have.",
              },
            ],
          },
        ],
      },
    ],
  },
}
