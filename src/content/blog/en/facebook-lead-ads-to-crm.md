---
title: 'How to get leads from your form or Facebook Lead Ads into your CRM in seconds'
description: "The three ways to connect web forms and Meta lead ads to your CRM: a direct webhook, Zapier or Make, and Meta's own API."
pubDate: 2026-12-08
lang: en
translationKey: facebook-lead-ads
pillar: agencias
sources:
  - title: 'Meta for Developers: Lead Ads'
    url: 'https://developers.facebook.com/docs/marketing-api/guides/lead-ads/'
  - title: 'Harvard Business Review: The Short Life of Online Sales Leads (2011)'
    url: 'https://hbr.org/2011/03/the-short-life-of-online-sales-leads'
---

A lead sitting in Meta's inbox or in the form's email is a lead nobody calls in time. And time matters: a study published in Harvard Business Review found that contacting within the first hour makes qualifying the lead nearly seven times as likely as waiting one more hour.

This guide shows how to get each lead into the CRM the moment it's submitted, depending on where it comes from.

## Case 1: your own form or landing page

The simplest case. If the form is yours, or your form tool supports webhooks, send each submission straight to the CRM with a POST.

In HágaleCRM every CRM has its own key. The URL looks like this:

```
POST /intake/<crm-key>
Content-Type: application/json

{
  "name": "Ana Torres",
  "phone": "+1 602 555 0134",
  "email": "ana@example.com",
  "utm_source": "facebook",
  "utm_campaign": "december-rentals"
}
```

A few recommendations:

- **Send the phone with its country code.** It makes duplicates easier to catch and calling from a phone easier.
- **Include source and campaign.** With `utm_source` and `utm_campaign` you can later see which campaign brings leads that qualify.
- **Don't drop extra fields.** Form-specific questions, like budget or number of bedrooms, are kept as lead attributes.

## Case 2: Meta instant forms with Zapier or Make

Facebook and Instagram instant forms keep leads inside Meta. There are two ways to get them out, and for most agencies the practical one is an automation tool.

The Zapier or Make flow is always the same:

1. **Trigger:** new lead in a Facebook Lead Ads form, picking the page and form.
2. **Action:** an HTTP POST request to that client's CRM capture URL.
3. **Mapping:** map each form field to a clear name such as `name`, `phone`, `email` and `utm_campaign`.

Test with a sample lead from Meta's lead ads testing tool before turning the campaign on.

## Case 3: Meta's API directly

Meta can notify you of new leads through webhooks in real time. But the webhook only tells you a lead exists; your server then has to fetch its data from the Marketing API. The app also needs the `leads_retrieval` and `pages_manage_ads` permissions, which means going through Meta's app review.

It's worth it if you manage many pages and don't want to pay for an automation tool. Otherwise, Zapier or Make get you the same result in an afternoon.

## How to know it's working

A connection that fails silently is worse than none. Check three things:

- **Capture errors.** If the CRM rejects a lead, for example because it has neither phone nor email, it should be logged and you should be alerted.
- **Leads in 48 hours.** If an active campaign stops sending leads, something broke.
- **Duplicates.** If the same person submits twice, it shouldn't create two leads.

HágaleCRM logs each CRM's capture errors, alerts you when a client has had no leads for 48 hours and, when a repeated phone or email arrives, notes it in the existing lead's history instead of duplicating it.

## An honest note

HágaleCRM has no native Facebook Lead Ads integration. It connects by webhook, directly or through Zapier or Make. For most agencies that's enough, with a bonus: the same method works for any form.

To try it, [create your free account](https://app.hagalecrm.com/sign-up), copy a CRM's capture URL and send your first lead.
