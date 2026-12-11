import type { Lang } from '../i18n';

type Doc = { path: string; altPath: string; title: string; description: string; heading: string; updated: string; sections: { heading: string; body: string[] }[] };
type LegalKey = 'privacy' | 'terms';

const email = 'varmiguemunoz@gmail.com';

export const legal: Record<Lang, Record<LegalKey, Doc>> = {
  es: {
    privacy: {
      path: '/privacidad',
      altPath: '/en/privacy',
      title: 'Política de privacidad · HágaleCRM',
      description: 'Cómo Bloomilite LLC trata los datos de las cuentas, los leads y el sitio de HágaleCRM.',
      heading: 'Política de privacidad',
      updated: '10 de diciembre de 2026',
      sections: [
        { heading: 'Quiénes somos', body: ['HágaleCRM es un producto de Bloomilite LLC, con domicilio en 4022 E Greenway Rd, Phoenix, AZ 85032, Estados Unidos. Esta política aplica a www.hagalecrm.com y al servicio en la nube en app.hagalecrm.com. Si instalas HágaleCRM en tu propio servidor, tú eres responsable de esos datos.'] },
        { heading: 'Qué datos tratamos', body: ['Datos de tu cuenta: nombre, correo y la información que necesitamos para iniciar sesión. Datos que cargas en el CRM: los leads, notas, tareas y archivos que tú o tu equipo agregan o envían por webhook, API o CSV. Datos de uso del sitio: páginas visitadas y datos técnicos del navegador, medidos con Google Analytics.'] },
        { heading: 'Para qué los usamos', body: ['Para darte acceso al servicio, guardar y mostrar tu información, enviarte avisos y reportes que configuras, mantener la seguridad y entender cómo se usa el sitio para mejorarlo. No vendemos tus datos ni los de tus leads.'] },
        { heading: 'Los datos de tus leads', body: ['Los leads que cargas son de tu negocio o de tus clientes. Los tratamos solo para prestarte el servicio y según tus instrucciones. Tú eres responsable de tener una base legal para recopilarlos y de informar a esas personas.'] },
        { heading: 'Con quién los compartimos', body: ['Con proveedores que nos ayudan a operar el servicio, como autenticación (Clerk), envío de correos (Resend), infraestructura y bases de datos, y analítica del sitio (Google Analytics). Cada uno trata los datos solo para ese fin. También podemos compartirlos si la ley lo exige.'] },
        { heading: 'Cuánto tiempo los guardamos', body: ['Mientras tu cuenta esté activa. Si eliminas un lead o tu cuenta, borramos esos datos de nuestros sistemas activos en un plazo razonable, salvo lo que debamos conservar por ley.'] },
        { heading: 'Tus derechos', body: [`Puedes pedirnos acceso, corrección, exportación o eliminación de tus datos escribiendo a ${email}. También puedes exportar tus leads a CSV desde la app en cualquier momento.`] },
        { heading: 'Cambios', body: ['Si cambiamos esta política, actualizaremos la fecha de esta página. Si el cambio es importante, te avisaremos por correo.'] },
      ],
    },
    terms: {
      path: '/terminos',
      altPath: '/en/terms',
      title: 'Términos de uso · HágaleCRM',
      description: 'Condiciones para usar el servicio en la nube de HágaleCRM, operado por Bloomilite LLC.',
      heading: 'Términos de uso',
      updated: '10 de diciembre de 2026',
      sections: [
        { heading: 'El servicio', body: ['Bloomilite LLC ofrece HágaleCRM en app.hagalecrm.com sin costo. Al crear una cuenta aceptas estos términos. El código fuente se distribuye por separado con licencia MIT, y esa licencia rige su uso cuando lo instalas tú.'] },
        { heading: 'Tu cuenta', body: ['Eres responsable de la información que cargas, de las personas que invitas y de mantener seguro tu acceso. Debes tener derecho a usar los datos de los leads que subes o recibes en el CRM.'] },
        { heading: 'Uso aceptable', body: ['No uses el servicio para enviar spam, cargar datos obtenidos sin consentimiento, infringir derechos de terceros, intentar acceder a cuentas ajenas o afectar el funcionamiento del servicio. Podemos suspender cuentas que incumplan estas reglas.'] },
        { heading: 'Disponibilidad', body: ['Hacemos lo posible por mantener el servicio disponible y seguro, pero se ofrece tal cual, sin garantías de disponibilidad continua. Te recomendamos exportar tus datos con regularidad.'] },
        { heading: 'Responsabilidad', body: ['En la medida que permita la ley, Bloomilite LLC no responde por pérdidas indirectas, lucro cesante ni pérdida de datos derivadas del uso del servicio.'] },
        { heading: 'Terminación', body: ['Puedes dejar de usar el servicio cuando quieras. Podemos cambiar o discontinuar el servicio en la nube avisando con anticipación razonable para que puedas exportar tus datos.'] },
        { heading: 'Ley aplicable y contacto', body: [`Estos términos se rigen por las leyes del estado de Arizona, Estados Unidos. Para cualquier duda escríbenos a ${email}.`] },
      ],
    },
  },
  en: {
    privacy: {
      path: '/en/privacy',
      altPath: '/privacidad',
      title: 'Privacy policy · HágaleCRM',
      description: 'How Bloomilite LLC handles account, lead and website data for HágaleCRM.',
      heading: 'Privacy policy',
      updated: 'December 10, 2026',
      sections: [
        { heading: 'Who we are', body: ['HágaleCRM is a product of Bloomilite LLC, 4022 E Greenway Rd, Phoenix, AZ 85032, United States. This policy covers www.hagalecrm.com and the cloud service at app.hagalecrm.com. If you install HágaleCRM on your own server, you are responsible for that data.'] },
        { heading: 'What data we handle', body: ['Account data: name, email and what we need to sign you in. Data you load into the CRM: the leads, notes, tasks and files you or your team add or send by webhook, API or CSV. Website usage data: pages visited and technical browser data, measured with Google Analytics.'] },
        { heading: 'What we use it for', body: ['To give you access to the service, store and show your information, send the alerts and reports you set up, keep things secure and understand how the site is used so we can improve it. We do not sell your data or your leads’ data.'] },
        { heading: 'Your leads’ data', body: ['The leads you load belong to your business or your clients. We process them only to provide the service and according to your instructions. You are responsible for having a legal basis to collect them and for informing those people.'] },
        { heading: 'Who we share it with', body: ['With providers that help us run the service, such as authentication (Clerk), email delivery (Resend), infrastructure and databases, and website analytics (Google Analytics). Each processes data only for that purpose. We may also share it when the law requires.'] },
        { heading: 'How long we keep it', body: ['While your account is active. If you delete a lead or your account, we remove that data from active systems within a reasonable time, except what we must keep by law.'] },
        { heading: 'Your rights', body: [`You can ask for access, correction, export or deletion of your data by writing to ${email}. You can also export your leads to CSV from the app at any time.`] },
        { heading: 'Changes', body: ['If we change this policy we will update the date on this page. If the change is significant we will let you know by email.'] },
      ],
    },
    terms: {
      path: '/en/terms',
      altPath: '/terminos',
      title: 'Terms of use · HágaleCRM',
      description: 'Conditions for using the HágaleCRM cloud service, run by Bloomilite LLC.',
      heading: 'Terms of use',
      updated: 'December 10, 2026',
      sections: [
        { heading: 'The service', body: ['Bloomilite LLC offers HágaleCRM at app.hagalecrm.com at no cost. By creating an account you accept these terms. The source code is distributed separately under the MIT license, which governs its use when you install it yourself.'] },
        { heading: 'Your account', body: ['You are responsible for the information you load, the people you invite and keeping your access secure. You must have the right to use the lead data you upload or receive in the CRM.'] },
        { heading: 'Acceptable use', body: ['Do not use the service to send spam, load data collected without consent, infringe third-party rights, try to access other accounts or disrupt the service. We may suspend accounts that break these rules.'] },
        { heading: 'Availability', body: ['We do our best to keep the service available and secure, but it is provided as is, with no guarantee of continuous availability. We recommend exporting your data regularly.'] },
        { heading: 'Liability', body: ['To the extent the law allows, Bloomilite LLC is not liable for indirect losses, lost profits or data loss arising from use of the service.'] },
        { heading: 'Termination', body: ['You can stop using the service whenever you want. We may change or discontinue the cloud service with reasonable notice so you can export your data.'] },
        { heading: 'Governing law and contact', body: [`These terms are governed by the laws of the State of Arizona, United States. For any question write to ${email}.`] },
      ],
    },
  },
};
