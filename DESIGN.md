---
name: HágaleCRM
description: Commercial site and blog for the open-source CRM for lead agencies, in Spanish and English.
colors:
  charcoal: "oklch(0.197 0.005 67.5)"
  charcoal-2: "oklch(0.233 0.007 67.5)"
  charcoal-3: "oklch(0.276 0.009 67.4)"
  rail: "oklch(0.17 0.004 48.5)"
  line: "oklch(0.332 0.012 72.4)"
  line-strong: "oklch(0.549 0.028 81)"
  cream: "oklch(0.932 0.042 90.8)"
  cream-dim: "oklch(0.821 0.042 90.3)"
  orange: "oklch(0.693 0.157 50.8)"
  orange-hover: "oklch(0.736 0.134 55.3)"
  orange-soft: "oklch(0.317 0.048 53.4)"
  sage: "oklch(0.743 0.091 127.3)"
  coral: "oklch(0.7 0.135 29.9)"
  coral-soft: "oklch(0.308 0.041 31.4)"
  sky: "oklch(0.76 0.095 236)"
  sky-soft: "oklch(0.32 0.04 236)"
typography:
  display:
    fontFamily: "Departure Mono, ui-monospace, monospace"
    fontSize: "3.875rem"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-0.02em"
  heading:
    fontFamily: "Departure Mono, ui-monospace, monospace"
    fontSize: "3.4375rem"
    fontWeight: 400
    lineHeight: 1.05
    letterSpacing: "-0.02em"
  title:
    fontFamily: "Departure Mono, ui-monospace, monospace"
    fontSize: "1.71875rem"
    fontWeight: 400
    lineHeight: 1.15
  lead:
    fontFamily: "Montserrat, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "Montserrat, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "Montserrat, ui-sans-serif, system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 600
    lineHeight: 1.3
  small:
    fontFamily: "Montserrat, ui-sans-serif, system-ui, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.6
  code:
    fontFamily: "Departure Mono, ui-monospace, monospace"
    fontSize: "0.8125rem"
    fontWeight: 400
    lineHeight: 1.7
  micro:
    fontFamily: "Departure Mono, ui-monospace, monospace"
    fontSize: "0.75rem"
    fontWeight: 400
    letterSpacing: "0.06em"
rounded:
  xs: "4px"
  sm: "10px"
  lg: "16px"
  pill: "999px"
spacing:
  gutter: "2rem"
  section: "7.5rem"
  wrap: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.orange}"
    textColor: "{colors.charcoal}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    height: "56px"
  button-ghost:
    backgroundColor: "{colors.charcoal}"
    textColor: "{colors.cream}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    height: "56px"
  card:
    backgroundColor: "{colors.charcoal-2}"
    textColor: "{colors.cream}"
    rounded: "{rounded.lg}"
    padding: "40px"
---

# Design System: HágaleCRM site

## Overview

**Creative North Star: "The agency console"**

A dark, ruled ledger that looks like the app it sells. The hero shows a replica of the agency console with sample data where, on load, a lead arrives and one client's guarantee ticks from 11 to 12. Everything else is editorial rows separated by hairlines: no icon-card grids, no eyebrows, no invented metrics.

## Colors

- **Orange** is action only: primary buttons, the arriving-lead moment, the timeline dots and code prompts.
- **Charcoal** is the ground; raised panels step to charcoal-2 and charcoal-3, the footer and capture band sit on rail.
- **Cream** is primary type; cream-dim for secondary copy and fine print.
- **Sage** is a confirmed check or a met guarantee; **coral** is a client below pace or what the product does not do; **sky** is the sample lead avatar.

## Typography

**Departure Mono** carries headings, numbers, code and the wordmark. **Montserrat** carries every sentence people read and buttons at 600. Feature titles inside lists use Montserrat at title size so long rows stay readable.

### Named Rules
**The No Eyebrow Rule.** No small labels above headings.
**The Mono Is Display Rule.** Departure Mono never sets a paragraph.
**The Sample Data Rule.** Any product replica carries a visible "Datos de ejemplo" tag.

## Layout

1200px wrap, 2rem gutter, sections up to 7.5rem with a hairline between them. Most sections are a two-column split: heading and lead on the left, ruled content on the right; they stack under 900px.

## Components

- **Agency console (signature):** table of sample clients with delivered of guaranteed, a meter and first contact; a toast announces the new lead. CSS-only, static under reduced motion.
- **Lead journey:** a vertical timeline with timestamps (0 s, 2 s, 3 s, 4 min, Monday); dots light up on scroll where supported.
- **Capture demo:** the JSON a form sends beside the lead card the client sees.
- **Fit columns:** check list of who it is for beside an x list of who it is not for.
- **SEO pages:** ruled sections, honest comparison table with a sourced note, related posts and FAQ.
- **Blog:** dated ledger index and a 44rem reading column with sources and a closing product card.

## Do's and Don'ts

- **Do** state limits (no funnels, email, SMS, white label) wherever features are listed.
- **Do** link every external figure to its source.
- **Don't** add emoji, glows, gradients, testimonials or numbers we cannot prove.
- **Don't** set paragraphs in Departure Mono.
