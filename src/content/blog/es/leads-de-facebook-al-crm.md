---
title: 'Cómo llevar los leads de tu formulario o de Facebook Lead Ads al CRM en segundos'
description: 'Las tres formas de conectar formularios web y anuncios de clientes potenciales de Meta con tu CRM: webhook directo, Zapier o Make, y la API de Meta.'
pubDate: 2026-12-08
lang: es
translationKey: facebook-lead-ads
pillar: agencias
sources:
  - title: 'Meta for Developers: Lead Ads'
    url: 'https://developers.facebook.com/docs/marketing-api/guides/lead-ads/'
  - title: 'Harvard Business Review: The Short Life of Online Sales Leads (2011)'
    url: 'https://hbr.org/2011/03/the-short-life-of-online-sales-leads'
---

Un lead que se queda en la bandeja de Meta o en el correo del formulario es un lead que nadie llama a tiempo. Y el tiempo importa: un estudio publicado en Harvard Business Review encontró que contactar en la primera hora multiplica casi por siete la probabilidad de calificar al lead frente a esperar una hora más.

Esta guía explica cómo hacer que cada lead llegue al CRM apenas se envía, según de dónde venga.

## Caso 1: tu propio formulario o landing

Es el caso más simple. Si el formulario es tuyo, o usas una herramienta de formularios que permite webhooks, envía cada respuesta directo al CRM con un POST.

En HágaleCRM cada CRM tiene su propia llave. La URL se ve así:

```
POST /intake/<llave-del-crm>
Content-Type: application/json

{
  "nombre": "Ana Torres",
  "telefono": "+1 602 555 0134",
  "correo": "ana@ejemplo.com",
  "utm_source": "facebook",
  "utm_campaign": "rentas-diciembre"
}
```

Algunas recomendaciones:

- **Envía el teléfono con código de país.** Facilita detectar duplicados y llamar desde el celular.
- **Incluye la fuente y la campaña.** Con `utm_source` y `utm_campaign` puedes ver después qué campaña trae leads que se califican.
- **No borres los campos extra.** Las preguntas propias del formulario, como el presupuesto o el número de habitaciones, se guardan como atributos del lead.

## Caso 2: formularios instantáneos de Meta con Zapier o Make

Los formularios instantáneos de Facebook e Instagram guardan los leads dentro de Meta. Para sacarlos tienes dos caminos, y para la mayoría de las agencias el más práctico es una herramienta de automatización.

El flujo en Zapier o Make es siempre el mismo:

1. **Disparador:** nuevo lead en un formulario de Facebook Lead Ads, eligiendo la página y el formulario.
2. **Acción:** una petición HTTP POST a la URL de captura del CRM de ese cliente.
3. **Mapeo:** relaciona cada campo del formulario con un nombre claro, como `nombre`, `telefono`, `correo` y `utm_campaign`.

Prueba con un lead de prueba desde la herramienta de pruebas de Meta antes de activar la campaña.

## Caso 3: la API de Meta directamente

Meta permite recibir los leads por webhooks en tiempo real. Pero el webhook solo avisa que hay un lead nuevo; luego tu servidor tiene que pedir los datos a la API de Marketing. Además, la app necesita los permisos `leads_retrieval` y `pages_manage_ads`, lo que implica pasar la revisión de apps de Meta.

Vale la pena si manejas muchas páginas y no quieres pagar una herramienta de automatización. Si no, Zapier o Make te dan el mismo resultado en una tarde.

## Cómo saber si está funcionando

Una conexión que falla en silencio es peor que no tenerla. Revisa tres cosas:

- **Errores de captura.** Si el CRM rechaza un lead, por ejemplo porque no trae ni teléfono ni correo, debe quedar registrado y avisarte.
- **Leads en 48 horas.** Si una campaña activa deja de enviar leads, algo se rompió.
- **Duplicados.** Si la misma persona envía el formulario dos veces, no debería crear dos leads.

HágaleCRM registra los errores de captura de cada CRM, alerta cuando un cliente lleva 48 horas sin leads y, si llega un teléfono o correo repetido, lo anota en el historial del lead existente en lugar de duplicarlo.

## Una nota honesta

HágaleCRM no tiene una integración nativa con Facebook Lead Ads. Se conecta por webhook, directo o a través de Zapier o Make. Para la mayoría de las agencias eso es suficiente, y tiene una ventaja: el mismo método sirve para cualquier formulario.

Si quieres probarlo, [crea tu cuenta gratis](https://app.hagalecrm.com/sign-up), copia la URL de captura de un CRM y envía tu primer lead.
