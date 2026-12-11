import type { Lang } from '../i18n';

type Section = { heading: string; body: string[]; list?: string[] };
type Comparison = {
  caption: string;
  columns: [string, string, string];
  rows: [string, string, string][];
  note: string;
  sourceUrl: string;
};

export type SeoPage = {
  key: 'agencias' | 'gohighlevel' | 'gratis' | 'open-source';
  path: string;
  altPath: string;
  navLabel: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  sections: Section[];
  comparison?: Comparison;
  faq: { q: string; a: string }[];
  related: string[];
};

const ghlPricing = 'https://www.gohighlevel.com/pricing';

const es: SeoPage[] = [
  {
    key: 'agencias',
    path: '/crm-para-agencias',
    altPath: '/en/crm-for-marketing-agencies',
    navLabel: 'CRM para agencias',
    title: 'CRM para agencias de marketing y generación de leads · HágaleCRM',
    description: 'Un CRM gratis para agencias de marketing: un espacio por cliente, garantía de leads medida cada día, avisos al instante y reporte semanal. Código abierto.',
    h1: 'Un CRM para agencias de marketing que entregan leads a sus clientes.',
    intro: 'La mayoría de los CRM están pensados para una sola empresa que vende. Una agencia de leads tiene otro problema: muchos clientes, cada uno con su equipo, sus leads y una promesa distinta. HágaleCRM está hecho para ese trabajo.',
    sections: [
      {
        heading: 'Qué necesita una agencia de su CRM',
        body: ['Si generas leads para otros negocios, tu CRM tiene que responder tres preguntas sin abrir una hoja de cálculo: cuántos leads le entregaste a cada cliente este mes, si su equipo los está llamando a tiempo y qué clientes van por debajo de lo prometido.'],
        list: [
          'Separar los datos de cada cliente sin mezclar contactos ni permisos.',
          'Medir lo entregado contra lo garantizado, cliente por cliente.',
          'Saber cuánto tarda cada equipo en hacer el primer contacto.',
          'Avisar en el momento en que entra un lead, a la persona correcta.',
          'Enviar un resumen semanal sin armarlo a mano.',
        ],
      },
      {
        heading: 'Un CRM por cliente, una consola para ti',
        body: [
          'En HágaleCRM cada cliente tiene su propio CRM, con su pipeline, sus usuarios y su llave para recibir leads. Tus vendedores y los del cliente solo ven lo que les corresponde.',
          'Desde la consola de agencia ves a todos tus clientes en una tabla: leads entregados, garantía, tiempo al primer contacto y alertas. Entras al CRM de cualquiera con un clic.',
        ],
      },
      {
        heading: 'La garantía de leads, medida y visible',
        body: [
          'Para cada cliente registras el acuerdo comercial: leads garantizados al mes, rango estimado, precio, inversión en anuncios, fecha de inicio y día de cobro. Ese acuerdo solo lo ve tu agencia.',
          'La consola compara lo entregado con lo prometido y marca a los clientes que van bajo el ritmo, los que llevan 48 horas sin leads y los que tienen leads sin atender. Tu cliente ve su avance contra la garantía, sin tus números internos.',
        ],
      },
      {
        heading: 'Velocidad de respuesta: la métrica que más pesa',
        body: ['Un estudio publicado en Harvard Business Review encontró que las empresas que contactaban un lead en menos de una hora tenían casi siete veces más probabilidad de calificarlo que las que esperaban una hora más. Por eso HágaleCRM avisa al instante y mide la mediana del primer contacto de cada cliente.'],
      },
    ],
    faq: [
      { q: '¿Cuántos clientes puedo tener?', a: 'No hay límite. Cada cliente es un CRM dentro de tu agencia y puedes crear los que necesites.' },
      { q: '¿Mis clientes pueden usar el CRM con su equipo?', a: 'Sí. Invitas a su equipo por correo como admins o vendedores de su CRM. Solo ven los leads de su negocio.' },
      { q: '¿Puedo cobrarles a mis clientes por el CRM?', a: 'HágaleCRM es gratis y de código abierto con licencia MIT, así que puedes incluirlo en tu servicio como quieras.' },
    ],
    related: ['crm-por-cliente-agencia', 'velocidad-de-respuesta-leads'],
  },
  {
    key: 'gohighlevel',
    path: '/alternativa-a-gohighlevel',
    altPath: '/en/gohighlevel-alternative',
    navLabel: 'Alternativa a GoHighLevel',
    title: 'Alternativa gratis y de código abierto a GoHighLevel · HágaleCRM',
    description: 'Compara HágaleCRM con GoHighLevel: qué hace cada uno, cuánto cuesta y cuándo conviene un CRM de código abierto para tu agencia de leads.',
    h1: 'Una alternativa a GoHighLevel, gratis y de código abierto.',
    intro: 'GoHighLevel es una plataforma completa para agencias: CRM, embudos, email, SMS y marca blanca. Si tu agencia vive de entregar leads y solo usa una parte de eso, quizás estás pagando por herramientas que no abres. Aquí está la comparación honesta.',
    sections: [
      {
        heading: 'Dónde GoHighLevel es mejor',
        body: ['Si necesitas todo en un solo lugar, GoHighLevel lo cubre: constructor de páginas y embudos, email marketing, SMS y llamadas, calendarios, reputación y una app con tu marca. HágaleCRM no hace nada de eso, y no pretende hacerlo.'],
      },
      {
        heading: 'Dónde HágaleCRM es mejor',
        body: ['HágaleCRM hace menos cosas, pero las que una agencia de leads usa todos los días están pensadas para ella: la garantía de leads de cada cliente medida en la consola, el tiempo al primer contacto, las alertas cuando un cliente va bajo el ritmo y el reporte semanal. Además es gratis, el código es tuyo y lo puedes instalar en tu servidor.'],
      },
      {
        heading: 'Cuándo tiene sentido cambiar',
        body: ['Tiene sentido si tus anuncios y formularios ya viven en otras herramientas y solo usas el CRM para recibir leads y que tus clientes los trabajen. Si dependes de los embudos, el email o el SMS de GoHighLevel, te conviene quedarte o combinar ambos.'],
        list: [
          'Pagas cada mes por funciones que tus clientes no usan.',
          'Quieres medir la garantía de cada cliente sin armar reportes a mano.',
          'Quieres tener el código y los datos en tu propia infraestructura.',
        ],
      },
    ],
    comparison: {
      caption: 'HágaleCRM y GoHighLevel, lado a lado',
      columns: ['', 'HágaleCRM', 'GoHighLevel'],
      rows: [
        ['Precio', 'Gratis', 'Desde 97 USD al mes; 297 y 497 USD en planes superiores'],
        ['Código abierto', 'Sí, licencia MIT', 'No'],
        ['Instalar en tu servidor', 'Sí, con Docker Compose', 'No'],
        ['Un espacio por cliente', 'Sí, un CRM por cliente', 'Sí, sub-cuentas'],
        ['Garantía de leads por cliente en la consola', 'Sí', 'No como función dedicada'],
        ['Embudos y constructor de páginas', 'No', 'Sí'],
        ['Email marketing, SMS y llamadas', 'No', 'Sí'],
        ['Marca blanca', 'No', 'Sí'],
      ],
      note: 'Precios de GoHighLevel tomados de su página oficial en diciembre de 2026. Pueden cambiar.',
      sourceUrl: ghlPricing,
    },
    faq: [
      { q: '¿Puedo migrar mis leads desde GoHighLevel?', a: 'Sí. Exporta tus contactos a CSV desde GoHighLevel e impórtalos en el CRM de cada cliente. HágaleCRM acepta hasta 10 000 filas por archivo y te deja elegir qué columna va en cada campo.' },
      { q: '¿Puedo usar ambos a la vez?', a: 'Sí. Puedes seguir usando los embudos de GoHighLevel y enviar los leads al webhook de HágaleCRM con un workflow.' },
      { q: '¿HágaleCRM tiene marca blanca?', a: 'No por ahora. Como el código es abierto, puedes modificarlo e instalarlo con tu marca en tu servidor.' },
    ],
    related: ['alternativas-a-gohighlevel', 'crm-por-cliente-agencia'],
  },
  {
    key: 'gratis',
    path: '/crm-gratis',
    altPath: '/en/free-crm',
    navLabel: 'CRM gratis',
    title: 'CRM gratis para equipos que reciben leads · HágaleCRM',
    description: 'HágaleCRM es un CRM gratis, sin planes de pago ni límite de usuarios: pipeline, historial, tareas, avisos al instante y captura de leads por webhook o CSV.',
    h1: 'Un CRM gratis de verdad, sin planes ni límite de usuarios.',
    intro: 'Muchos CRM gratis lo son hasta que agregas al tercer vendedor o necesitas una integración. HágaleCRM no tiene planes de pago: todo lo que ves está incluido.',
    sections: [
      {
        heading: 'Qué incluye',
        body: ['Todo lo que un equipo necesita para no perder leads, sin funciones bloqueadas detrás de un plan.'],
        list: [
          'Pipeline con plantillas para rentas, B2B o genérico, y etapas que puedes ajustar.',
          'Historial de cada lead con notas, llamadas, reuniones, comentarios y tareas.',
          'Tareas con responsable y fecha, con aviso una hora antes de vencer.',
          'Avisos por correo y en la app cuando entra un lead o te asignan uno.',
          'Captura por webhook, API e importación de CSV, con detección de duplicados.',
          'Reporte semanal, exportación a CSV y la app en español y en inglés.',
        ],
      },
      {
        heading: 'Por qué es gratis',
        body: ['HágaleCRM nació como la herramienta interna de Ali Muñoz Advisory, una agencia de leads. Lo publicamos como software libre con licencia MIT para que cualquier equipo lo use y lo mejore. Puedes usarlo en la nube o instalarlo en tu propio servidor.'],
      },
      {
        heading: 'Para quién no es',
        body: ['Si necesitas email marketing masivo, embudos, facturación o un CRM de ventas complejas con muchas personas por cuenta, hay herramientas más adecuadas. HágaleCRM está enfocado en recibir leads y convertirlos rápido.'],
      },
    ],
    faq: [
      { q: '¿Hay un límite de leads o de usuarios?', a: 'No. No hay planes de pago ni límites de leads, usuarios o CRMs.' },
      { q: '¿Necesito tarjeta para registrarme?', a: 'No. Creas tu cuenta con tu correo y empiezas.' },
      { q: '¿Qué pasa con mis datos si me voy?', a: 'Exportas tus leads a CSV cuando quieras. Y si prefieres tenerlos tú, puedes instalar HágaleCRM en tu servidor.' },
    ],
    related: ['crm-gratis-que-debe-tener', 'leads-de-facebook-al-crm'],
  },
  {
    key: 'open-source',
    path: '/crm-open-source',
    altPath: '/en/open-source-crm',
    navLabel: 'CRM open source',
    title: 'CRM open source para agencias, con licencia MIT · HágaleCRM',
    description: 'HágaleCRM es un CRM de código abierto con licencia MIT. React, NestJS, MongoDB y Redis; se instala con Docker Compose en tu servidor.',
    h1: 'Un CRM open source que puedes instalar, leer y cambiar.',
    intro: 'El código completo de HágaleCRM está en GitHub con licencia MIT. No hay una edición “enterprise” cerrada ni funciones reservadas: lo que corre en app.hagalecrm.com es lo mismo que puedes instalar tú.',
    sections: [
      {
        heading: 'El stack',
        body: ['Un monorepo con pnpm y Turborepo, pensado para que cualquier desarrollador lo entienda rápido.'],
        list: [
          'Frontend en React 19 con Vite.',
          'API en NestJS con arquitectura hexagonal y MongoDB.',
          'Worker con BullMQ y Redis para avisos, reportes y tareas programadas.',
          'Contratos compartidos con zod entre frontend y API.',
          'Autenticación con Clerk.',
        ],
      },
      {
        heading: 'Instalarlo en tu servidor',
        body: ['El repositorio incluye un Docker Compose con MongoDB en réplica, Redis, la API, el worker y la web. Necesitas tus propias llaves de Clerk para el inicio de sesión. Las instrucciones completas están en el README del repositorio.'],
      },
      {
        heading: 'Qué te permite la licencia MIT',
        body: ['Puedes usar, copiar, modificar y distribuir el software, también con fines comerciales, siempre que conserves el aviso de copyright y la licencia. El software se entrega tal cual, sin garantías.'],
      },
    ],
    faq: [
      { q: '¿Puedo modificarlo para mi agencia?', a: 'Sí. La licencia MIT te permite modificarlo y usarlo comercialmente.' },
      { q: '¿Aceptan contribuciones?', a: 'Sí. Abre un issue o un pull request en GitHub.' },
      { q: '¿Tengo que instalarlo para usarlo?', a: 'No. Puedes usarlo gratis en app.hagalecrm.com sin instalar nada.' },
    ],
    related: ['alternativas-a-gohighlevel', 'crm-gratis-que-debe-tener'],
  },
];

const en: SeoPage[] = [
  {
    key: 'agencias',
    path: '/en/crm-for-marketing-agencies',
    altPath: '/crm-para-agencias',
    navLabel: 'CRM for agencies',
    title: 'CRM for marketing and lead generation agencies · HágaleCRM',
    description: 'A free CRM for marketing agencies: one workspace per client, lead guarantee measured daily, instant alerts and a weekly report. Open source.',
    h1: 'A CRM for marketing agencies that deliver leads to their clients.',
    intro: 'Most CRMs are built for one company selling. A lead agency has a different problem: many clients, each with its own team, leads and promise. HágaleCRM is built for that work.',
    sections: [
      {
        heading: 'What an agency needs from its CRM',
        body: ['If you generate leads for other businesses, your CRM should answer three questions without a spreadsheet: how many leads you delivered to each client this month, whether their team is calling on time, and which clients are below what you promised.'],
        list: [
          "Keep each client's data apart, with no mixed contacts or permissions.",
          'Measure delivered against guaranteed, client by client.',
          'Know how long each team takes to make first contact.',
          'Alert the right person the moment a lead comes in.',
          'Send a weekly summary without building it by hand.',
        ],
      },
      {
        heading: 'One CRM per client, one console for you',
        body: [
          'In HágaleCRM every client gets their own CRM, with its pipeline, users and key for receiving leads. Your sellers and the client’s only see what belongs to them.',
          'From the agency console you see every client in one table: delivered leads, guarantee, time to first contact and alerts. Step into any CRM with one click.',
        ],
      },
      {
        heading: 'The lead guarantee, measured and visible',
        body: [
          'For each client you record the deal: guaranteed leads per month, estimated range, price, ad spend, start date and billing day. Only your agency sees it.',
          'The console compares delivered with promised and flags clients below pace, those with no leads in 48 hours and those with unattended leads. Your client sees their progress against the guarantee, without your internal numbers.',
        ],
      },
      {
        heading: 'Speed to lead: the metric that weighs most',
        body: ['A study published in Harvard Business Review found that firms contacting a lead within an hour were nearly seven times as likely to qualify it as those that waited one more hour. That is why HágaleCRM alerts instantly and tracks each client’s median time to first contact.'],
      },
    ],
    faq: [
      { q: 'How many clients can I have?', a: 'There is no limit. Each client is a CRM inside your agency and you can create as many as you need.' },
      { q: 'Can my clients use the CRM with their team?', a: 'Yes. Invite their team by email as admins or sellers of their CRM. They only see their own leads.' },
      { q: 'Can I charge my clients for the CRM?', a: 'HágaleCRM is free and open source under the MIT license, so you can include it in your service however you like.' },
    ],
    related: ['crm-per-client-agency', 'speed-to-lead'],
  },
  {
    key: 'gohighlevel',
    path: '/en/gohighlevel-alternative',
    altPath: '/alternativa-a-gohighlevel',
    navLabel: 'GoHighLevel alternative',
    title: 'Free, open-source GoHighLevel alternative · HágaleCRM',
    description: 'Compare HágaleCRM with GoHighLevel: what each does, what it costs and when an open-source CRM makes sense for your lead agency.',
    h1: 'A free, open-source alternative to GoHighLevel.',
    intro: 'GoHighLevel is a full platform for agencies: CRM, funnels, email, SMS and white label. If your agency lives on delivering leads and uses only part of it, you may be paying for tools you never open. Here is the honest comparison.',
    sections: [
      {
        heading: 'Where GoHighLevel is better',
        body: ['If you need everything in one place, GoHighLevel covers it: page and funnel builder, email marketing, SMS and calls, calendars, reputation and a branded app. HágaleCRM does none of that and does not try to.'],
      },
      {
        heading: 'Where HágaleCRM is better',
        body: ['HágaleCRM does fewer things, but the ones a lead agency uses every day are built for it: each client’s lead guarantee measured in the console, time to first contact, alerts when a client falls below pace and the weekly report. It is also free, the code is yours and you can run it on your own server.'],
      },
      {
        heading: 'When switching makes sense',
        body: ['It makes sense if your ads and forms already live in other tools and you only use the CRM to receive leads and let clients work them. If you depend on GoHighLevel’s funnels, email or SMS, stay or combine both.'],
        list: [
          'You pay every month for features your clients never use.',
          'You want to measure each client’s guarantee without hand-built reports.',
          'You want the code and data on your own infrastructure.',
        ],
      },
    ],
    comparison: {
      caption: 'HágaleCRM and GoHighLevel side by side',
      columns: ['', 'HágaleCRM', 'GoHighLevel'],
      rows: [
        ['Price', 'Free', 'From 97 USD a month; 297 and 497 USD on higher plans'],
        ['Open source', 'Yes, MIT license', 'No'],
        ['Run on your server', 'Yes, with Docker Compose', 'No'],
        ['One workspace per client', 'Yes, one CRM per client', 'Yes, sub-accounts'],
        ['Per-client lead guarantee in the console', 'Yes', 'Not as a dedicated feature'],
        ['Funnels and page builder', 'No', 'Yes'],
        ['Email marketing, SMS and calls', 'No', 'Yes'],
        ['White label', 'No', 'Yes'],
      ],
      note: 'GoHighLevel prices taken from its official page in December 2026. They may change.',
      sourceUrl: ghlPricing,
    },
    faq: [
      { q: 'Can I migrate my leads from GoHighLevel?', a: "Yes. Export your contacts to CSV from GoHighLevel and import them into each client's CRM. HágaleCRM accepts up to 10,000 rows per file and lets you map each column." },
      { q: 'Can I use both at once?', a: "Yes. Keep GoHighLevel's funnels and send leads to HágaleCRM's webhook with a workflow." },
      { q: 'Does HágaleCRM offer white label?', a: 'Not for now. Since the code is open, you can change it and run it under your brand on your server.' },
    ],
    related: ['gohighlevel-alternatives', 'crm-per-client-agency'],
  },
  {
    key: 'gratis',
    path: '/en/free-crm',
    altPath: '/crm-gratis',
    navLabel: 'Free CRM',
    title: 'Free CRM for teams that receive leads · HágaleCRM',
    description: 'HágaleCRM is a free CRM with no paid plans or user limits: pipeline, history, tasks, instant alerts and lead capture by webhook or CSV.',
    h1: 'A truly free CRM, with no plans and no user limit.',
    intro: 'Many free CRMs stay free until you add a third seller or need an integration. HágaleCRM has no paid plans: everything you see is included.',
    sections: [
      {
        heading: "What's included",
        body: ['Everything a team needs to stop losing leads, with nothing locked behind a plan.'],
        list: [
          'Pipeline with rentals, B2B or generic templates and stages you can adjust.',
          'A history for each lead with notes, calls, meetings, comments and tasks.',
          'Tasks with an owner and due date, with an alert an hour before.',
          'Email and in-app alerts when a lead arrives or is assigned to you.',
          'Capture by webhook, API and CSV import, with duplicate detection.',
          'Weekly report, CSV export and the app in English and Spanish.',
        ],
      },
      {
        heading: 'Why it is free',
        body: ['HágaleCRM started as the internal tool of Ali Muñoz Advisory, a lead agency. We published it as free software under the MIT license so any team can use it and improve it. Use it in the cloud or install it on your own server.'],
      },
      {
        heading: 'Who it is not for',
        body: ['If you need mass email marketing, funnels, invoicing or a CRM for complex sales with many people per account, other tools fit better. HágaleCRM focuses on receiving leads and converting them fast.'],
      },
    ],
    faq: [
      { q: 'Is there a lead or user limit?', a: 'No. There are no paid plans and no limits on leads, users or CRMs.' },
      { q: 'Do I need a card to sign up?', a: 'No. Create your account with your email and start.' },
      { q: 'What happens to my data if I leave?', a: 'Export your leads to CSV any time. If you prefer to hold them yourself, install HágaleCRM on your server.' },
    ],
    related: ['free-crm-for-leads', 'facebook-lead-ads-to-crm'],
  },
  {
    key: 'open-source',
    path: '/en/open-source-crm',
    altPath: '/crm-open-source',
    navLabel: 'Open-source CRM',
    title: 'Open-source CRM for agencies, MIT licensed · HágaleCRM',
    description: 'HágaleCRM is an open-source CRM under the MIT license. React, NestJS, MongoDB and Redis; it runs on your server with Docker Compose.',
    h1: 'An open-source CRM you can install, read and change.',
    intro: 'The full HágaleCRM code is on GitHub under the MIT license. There is no closed “enterprise” edition and no reserved features: what runs at app.hagalecrm.com is what you can install yourself.',
    sections: [
      {
        heading: 'The stack',
        body: ['A pnpm and Turborepo monorepo, built so any developer can understand it quickly.'],
        list: [
          'React 19 frontend with Vite.',
          'NestJS API with hexagonal architecture and MongoDB.',
          'BullMQ and Redis worker for alerts, reports and scheduled jobs.',
          'Shared zod contracts between frontend and API.',
          'Authentication with Clerk.',
        ],
      },
      {
        heading: 'Running it on your server',
        body: ['The repository ships a Docker Compose file with a MongoDB replica set, Redis, the API, the worker and the web app. You need your own Clerk keys for sign-in. Full instructions are in the repository README.'],
      },
      {
        heading: 'What the MIT license allows',
        body: ['You can use, copy, modify and distribute the software, commercially too, as long as you keep the copyright notice and the license. The software is provided as is, without warranty.'],
      },
    ],
    faq: [
      { q: 'Can I modify it for my agency?', a: 'Yes. The MIT license lets you modify it and use it commercially.' },
      { q: 'Do you accept contributions?', a: 'Yes. Open an issue or a pull request on GitHub.' },
      { q: 'Do I have to install it to use it?', a: 'No. Use it free at app.hagalecrm.com without installing anything.' },
    ],
    related: ['gohighlevel-alternatives', 'free-crm-for-leads'],
  },
];

export const seoPages: Record<Lang, SeoPage[]> = { es, en };
export const pillarPath = (lang: Lang, key: SeoPage['key']) => seoPages[lang].find((page) => page.key === key)!.path;
