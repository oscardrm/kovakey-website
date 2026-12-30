import type { Lang } from '.'

export interface PrivacySection {
  title: string
  paragraphs?: string[]
  list?: string[]
  link?: { label: string; href: string }
}

export interface PrivacyContent {
  lang: Lang
  metaTitle: string
  metaDescription: string
  title: string
  effective: string
  contactLabel: string
  sections: PrivacySection[]
  back: string
  homeHref: string
  switchLabel: string
  switchTo: string
}

// The page is plain text: no HTML in these strings. Keep both languages in step.
const contact = 'support@kovakey.app'
const googlePolicy = 'https://policies.google.com/privacy'
const userDataPolicy = 'https://developers.google.com/terms/api-services-user-data-policy'

export const privacyContact = contact

export const privacy: Record<Lang, PrivacyContent> = {
  es: {
    lang: 'es',
    metaTitle: 'Política de privacidad · KovaKey',
    metaDescription: 'Qué datos guarda KovaKey, dónde los guarda y qué hace con los datos de Google Drive e iCloud.',
    title: 'Política de privacidad',
    effective: 'Fecha de entrada en vigor: 25 de diciembre de 2026.',
    contactLabel: 'Contacto',
    back: 'Volver a KovaKey',
    homeHref: '/es',
    switchLabel: 'English',
    switchTo: '/privacy',
    sections: [
      {
        title: 'Resumen',
        paragraphs: [
          'KovaKey es un gestor de contraseñas que guarda tus datos en tu dispositivo, cifrados con tu contraseña maestra. No tenemos servidores que reciban tus datos, no usamos analítica, publicidad ni rastreadores, y no creamos cuentas de KovaKey.',
        ],
      },
      {
        title: 'Qué datos guarda la app y dónde',
        paragraphs: [
          'Tu bóveda (contraseñas, notas, tarjetas, adjuntos y demás elementos) se guarda cifrada en el almacenamiento de tu dispositivo. Las claves se derivan de tu contraseña maestra y nunca salen del dispositivo sin cifrar. Si olvidas la contraseña maestra, solo puedes recuperar la bóveda con tu clave de recuperación.',
        ],
      },
      {
        title: 'Google Drive (opcional)',
        paragraphs: [
          'Si conectas tu cuenta de Google, KovaKey puede guardar una copia cifrada de tu bóveda en tu propio Google Drive, en una carpeta oculta que solo la app puede ver. Solo se sube el archivo cifrado. Nunca se suben contraseñas ni datos sin cifrar.',
          'Para las bóvedas compartidas, el archivo cifrado se guarda en tu Drive en una carpeta visible llamada Kovakey Shared. Si la compartes con otra persona, Google le da acceso a ese archivo. La contraseña de la bóveda compartida no pasa por Google: la compartes tú por otro medio.',
          'Usamos únicamente los permisos de Google Drive necesarios: drive.appdata (la copia de tu bóveda) y drive.file (solo los archivos que crea la app o que tú eliges). KovaKey no lee ningún otro archivo de tu Drive.',
          'Los datos de Google se usan solo para guardar y sincronizar tus bóvedas cifradas. No se transfieren a nadie, no se usan para publicidad ni para entrenar modelos, y nadie los lee: todo ocurre en tu dispositivo.',
        ],
        link: { label: 'Política de privacidad de Google', href: googlePolicy },
      },
      {
        title: 'Uso limitado de los datos de Google',
        paragraphs: [
          'El uso y la transferencia que hace KovaKey de la información recibida de las APIs de Google cumplen la Política de datos de usuario de los servicios de API de Google (Google API Services User Data Policy), incluidos los requisitos de uso limitado (Limited Use).',
        ],
        link: { label: 'Google API Services User Data Policy', href: userDataPolicy },
      },
      {
        title: 'iCloud (opcional)',
        paragraphs: [
          'En las apps de Apple puedes sincronizar tu bóveda a través de tu propia cuenta de iCloud. Solo se sube la bóveda cifrada; Apple no puede leer su contenido y KovaKey no tiene acceso a tu cuenta.',
          'Si compartes una bóveda por iCloud, Apple da acceso al archivo cifrado a las personas que invites.',
        ],
      },
      {
        title: 'Comprobación de contraseñas filtradas (opcional)',
        paragraphs: [
          'La comprobación de filtraciones está disponible en las apps de Apple y de Windows, y está desactivada por defecto. Si la activas, se envían a Have I Been Pwned los cinco primeros caracteres del hash de tus contraseñas, nunca la contraseña ni el hash completo. El servicio puede ver tu dirección IP. Puedes desactivarla en cualquier momento.',
        ],
      },
      {
        title: 'Iconos de sitios (opcional)',
        paragraphs: [
          'En las apps de iPhone, iPad y Mac puedes activar los iconos de sitios. Está desactivado por defecto. Si lo activas, la app pide el icono directamente al sitio web de cada login: el sitio recibe la petición de su dominio y puede ver tu dirección IP. Nunca se envían tu usuario, tu contraseña ni la dirección completa, y no interviene ningún servicio de terceros ni de KovaKey. La petición se hace cuando la app muestra el login. Un icono guardado se renueva pasados 30 días; si un sitio no entrega ninguno, se puede volver a pedir la próxima vez que abras la app.',
          'Los iconos se guardan cifrados solo en tu dispositivo y no se sincronizan. Al desactivar la opción se borran.',
        ],
      },
      {
        title: 'Compras',
        paragraphs: [
          'Premium se compra a través de la App Store o de Google Play. Apple o Google gestionan el pago; KovaKey no recibe los datos de tu tarjeta.',
        ],
      },
      {
        title: 'Lo que no hacemos',
        list: [
          'No recogemos analítica, estadísticas de uso ni informes de errores.',
          'No mostramos publicidad y no vendemos ni compartimos datos.',
          'No usamos rastreadores ni identificadores publicitarios.',
          'No tenemos acceso a tu bóveda ni a tu contraseña maestra.',
        ],
      },
      {
        title: 'Permisos del dispositivo',
        paragraphs: [
          'Usamos Face ID o Touch ID solo para desbloquear la app en tu dispositivo, si lo activas. La extensión de autocompletado usa el sistema de contraseñas de iOS para rellenar tus credenciales en otras apps y webs cuando tú lo pides.',
          'En Android, el desbloqueo con huella o rostro usa el sistema biométrico del dispositivo; KovaKey no recibe tus datos biométricos. La cámara se usa solo cuando escaneas un código QR para añadir un código de un solo uso: la imagen se procesa en el dispositivo y no se guarda ni se envía. El autocompletado y las passkeys usan los servicios del sistema y solo entregan una credencial cuando tú la eliges. Para autocompletar, Android entrega a KovaKey la estructura del formulario en pantalla (la app o web y sus campos); si aceptas guardar un inicio de sesión, también el usuario y la contraseña que escribiste. Se procesa en el dispositivo. La conexión a Internet se usa para sincronizar con tu Google Drive; las compras las gestiona Google Play. Las bibliotecas de Google para el inicio de sesión y las compras incluidas en la app de Android se comunican con Google y pueden enviarle datos técnicos de diagnóstico, según la política de privacidad de Google. KovaKey no recibe esos datos.',
        ],
      },
      {
        title: 'Extensión para Chrome',
        paragraphs: [
          'La extensión guarda tu bóveda cifrada en el almacenamiento del navegador y la sincroniza con tu propio Google Drive, con el permiso drive.appdata (la copia de tu bóveda en una carpeta oculta). No envía nada a KovaKey.',
          'Solo rellena un inicio de sesión cuando tú lo pides, en páginas HTTPS y en el sitio para el que se guardó. No lee el contenido de las páginas que visitas ni tu historial. Se bloquea sola cuando el equipo está inactivo o se bloquea la pantalla.',
        ],
      },
      {
        title: 'Borrar tus datos',
        paragraphs: [
          'Al desinstalar KovaKey se borran los datos locales de tu dispositivo. Los datos que hayas guardado en iCloud siguen en tu cuenta hasta que los borres desde la app o desde los ajustes de iCloud. Los archivos que hayas guardado en Google Drive siguen en tu Drive hasta que los borres desde Google Drive o desde la app (en bóvedas compartidas, «Eliminar para todos», que la app de Android no tiene). Puedes quitarle a KovaKey el acceso a tu cuenta de Google en cualquier momento desde myaccount.google.com/permissions.',
        ],
      },
      {
        title: 'Cambios',
        paragraphs: ['Si cambiamos esta política, actualizaremos la fecha de arriba.'],
      },
    ],
  },
  en: {
    lang: 'en',
    metaTitle: 'Privacy policy · KovaKey',
    metaDescription: 'What KovaKey stores, where it stores it, and what it does with Google Drive and iCloud data.',
    title: 'Privacy policy',
    effective: 'Effective date: December 25, 2026.',
    contactLabel: 'Contact',
    back: 'Back to KovaKey',
    homeHref: '/',
    switchLabel: 'Español',
    switchTo: '/es/privacidad',
    sections: [
      {
        title: 'Summary',
        paragraphs: [
          'KovaKey is a password manager that keeps your data on your device, encrypted with your master password. We have no servers that receive your data, we use no analytics, advertising or trackers, and we do not create KovaKey accounts.',
        ],
      },
      {
        title: 'What the app stores and where',
        paragraphs: [
          "Your vault (passwords, notes, cards, attachments and other items) is stored encrypted on your device's storage. Keys are derived from your master password and never leave the device unencrypted. If you forget your master password, the vault can only be recovered with your recovery key.",
        ],
      },
      {
        title: 'Google Drive (optional)',
        paragraphs: [
          'If you connect your Google account, KovaKey can store an encrypted copy of your vault in your own Google Drive, in a hidden folder only the app can see. Only the encrypted file is uploaded. Passwords and unencrypted data are never uploaded.',
          "For shared vaults, the encrypted file is stored in your Drive in a visible folder called Kovakey Shared. If you share it with someone, Google gives them access to that file. The shared vault's password never goes through Google: you share it through another channel.",
          'We only request the Google Drive permissions the app needs: drive.appdata (the copy of your vault) and drive.file (only files the app creates or that you pick). KovaKey reads no other file in your Drive.',
          'Google data is used only to store and sync your encrypted vaults. It is not transferred to anyone, not used for advertising or to train models, and no person reads it: everything happens on your device.',
        ],
        link: { label: 'Google privacy policy', href: googlePolicy },
      },
      {
        title: 'Limited Use of Google data',
        paragraphs: [
          "KovaKey's use and transfer of information received from Google APIs adheres to the Google API Services User Data Policy, including the Limited Use requirements.",
        ],
        link: { label: 'Google API Services User Data Policy', href: userDataPolicy },
      },
      {
        title: 'iCloud (optional)',
        paragraphs: [
          'In the Apple apps you can sync your vault through your own iCloud account. Only the encrypted vault is uploaded; Apple cannot read its contents and KovaKey has no access to your account.',
          'If you share a vault through iCloud, Apple gives the people you invite access to the encrypted file.',
        ],
      },
      {
        title: 'Breached-password check (optional)',
        paragraphs: [
          'The breach check is available in the Apple and Windows apps, and is off by default. If you turn it on, the first five characters of the hash of your passwords are sent to Have I Been Pwned, never the password or the full hash. The service can see your IP address. You can turn it off at any time.',
        ],
      },
      {
        title: 'Site icons (optional)',
        paragraphs: [
          'In the iPhone, iPad and Mac apps you can turn on site icons. It is off by default. If you turn it on, the app asks each login\'s website directly for its icon: the site receives a request for its domain and can see your IP address. Your username, password and the full address are never sent, and no third-party or KovaKey service is involved. The request is made when the app shows the login. A saved icon is renewed after 30 days; if a site returns none, it may be asked again the next time you open the app.',
          'Icons are stored encrypted on your device only and are not synced. Turning the option off deletes them.',
        ],
      },
      {
        title: 'Purchases',
        paragraphs: [
          'Premium is bought through the App Store or Google Play. Apple or Google handles the payment; KovaKey does not receive your card details.',
        ],
      },
      {
        title: 'What we do not do',
        list: [
          'We collect no analytics, usage statistics or crash reports.',
          'We show no advertising and do not sell or share data.',
          'We use no trackers and no advertising identifiers.',
          'We have no access to your vault or your master password.',
        ],
      },
      {
        title: 'Device permissions',
        paragraphs: [
          "We use Face ID or Touch ID only to unlock the app on your device, if you turn it on. The AutoFill extension uses iOS's password system to fill your credentials in other apps and websites when you ask it to.",
          'On Android, fingerprint or face unlock uses the device\'s biometric system; KovaKey never receives your biometric data. The camera is used only when you scan a QR code to add a one-time code: the image is processed on the device and is neither saved nor sent. Autofill and passkeys use the system services and hand over a credential only when you pick it. To autofill, Android gives KovaKey the structure of the form on screen (the app or website and its fields); if you accept saving a login, also the username and password you typed. This is processed on the device. The internet connection is used to sync with your Google Drive; purchases are handled by Google Play. Google\'s sign-in and billing libraries included in the Android app communicate with Google and may send it technical diagnostic data, under Google\'s privacy policy. KovaKey does not receive that data.',
        ],
      },
      {
        title: 'Chrome extension',
        paragraphs: [
          'The extension keeps your vault encrypted in the browser storage and syncs it through your own Google Drive, with the drive.appdata permission (the copy of your vault in a hidden folder). It sends nothing to KovaKey.',
          'It fills a login only when you ask, on HTTPS pages and on the site the login was saved for. It does not read the content of the pages you visit or your browsing history. It locks itself when your computer is idle or the screen locks.',
        ],
      },
      {
        title: 'Deleting your data',
        paragraphs: [
          'Deleting KovaKey removes its local data from your device. Data you saved in iCloud stays in your account until you delete it from the app or from iCloud settings. Files you saved in Google Drive stay in your Drive until you delete them from Google Drive or from the app (for shared vaults, "Delete for everyone", which the Android app does not have). You can remove KovaKey\'s access to your Google account at any time at myaccount.google.com/permissions.',
        ],
      },
      {
        title: 'Changes',
        paragraphs: ['If we change this policy, we will update the date above.'],
      },
    ],
  },
}
