---
name: NEXUSDV
description: A development studio in Lima presented on a dark, grain-textured stage with one lime accent; real projects, clear fixed prices and a lime closing block lead to WhatsApp or a short contact form.
colors:
  stage: "#08090B"
  stage-2: "#0C0D10"
  graphite-1: "#111215"
  graphite-2: "#17191D"
  graphite-3: "#1F2227"
  paper: "#F2F3EE"
  paper-2: "#E2E4DD"
  lime: "#C8F135"
  lime-hover: "#D6F85A"
  lime-soft: "rgba(200,241,53,.12)"
  ink: "#0B0F14"
  text: "#F2F4EE"
  text-2: "#A3AAB1"
  text-3: "#89919A"
  line: "rgba(255,255,255,.1)"
  line-2: "rgba(255,255,255,.16)"
  status-online: "#2FBF6B"
typography:
  display:
    fontFamily: "Proxima Nova, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(42px, 5.4vw, 76px)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.04em"
  display-close:
    fontFamily: "Proxima Nova, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(36px, 5vw, 68px)"
    fontWeight: 600
    lineHeight: 1.02
    letterSpacing: "-0.04em"
  headline:
    fontFamily: "Proxima Nova, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(24px, 2.5vw, 34px)"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.035em"
  figure:
    fontFamily: "Proxima Nova, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(40px, 4vw, 56px)"
    fontWeight: 600
    lineHeight: 1
    letterSpacing: "-0.04em"
  title:
    fontFamily: "Proxima Nova, Helvetica Neue, Arial, sans-serif"
    fontSize: "22px"
    fontWeight: 600
    lineHeight: 1.2
    letterSpacing: "-0.02em"
  lead:
    fontFamily: "Proxima Nova, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(16px, 1.25vw, 18px)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "Proxima Nova, Helvetica Neue, Arial, sans-serif"
    fontSize: "17px"
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: "Proxima Nova, Helvetica Neue, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 400
    lineHeight: 1.45
  label:
    fontFamily: "Proxima Nova, Helvetica Neue, Arial, sans-serif"
    fontSize: "13.5px"
    fontWeight: 400
    lineHeight: 1.4
  button:
    fontFamily: "Proxima Nova, Helvetica Neue, Arial, sans-serif"
    fontSize: "15px"
    fontWeight: 600
    letterSpacing: "-0.005em"
rounded:
  tag: "8px"
  chip: "10px"
  button: "12px"
  button-lg: "14px"
  tile: "16px"
  bar: "18px"
  card: "22px"
  frame: "30px"
  round: "999px"
spacing:
  gutter: "20px"
  grid-gap: "16px"
  card-pad: "22px"
  plan-pad: "28px"
  head-gap: "14px"
  head-bottom: "clamp(40px, 5vw, 64px)"
  section: "clamp(110px, 13vw, 190px)"
  section-sm: "96px"
  container: "1200px"
components:
  button-primary:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "0 18px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "{colors.lime-hover}"
    textColor: "{colors.ink}"
  button-primary-lg:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.ink}"
    rounded: "{rounded.button-lg}"
    padding: "0 24px"
    height: "52px"
  button-light:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "0 18px"
    height: "44px"
  button-ghost:
    backgroundColor: "rgba(255,255,255,.03)"
    textColor: "{colors.text}"
    typography: "{typography.button}"
    rounded: "{rounded.button}"
    padding: "0 18px"
    height: "44px"
  nav-bar:
    backgroundColor: "rgba(14,15,18,.78)"
    textColor: "{colors.text-2}"
    rounded: "{rounded.bar}"
    height: "64px"
    padding: "0 10px 0 18px"
  card-project:
    backgroundColor: "{colors.graphite-2}"
    textColor: "{colors.text}"
    rounded: "{rounded.card}"
    padding: "0 22px 22px"
  card-plan:
    backgroundColor: "{colors.graphite-2}"
    textColor: "{colors.text}"
    rounded: "{rounded.card}"
    padding: "{spacing.plan-pad}"
  faq-item:
    backgroundColor: "{colors.graphite-1}"
    textColor: "{colors.text}"
    rounded: "{rounded.tile}"
    padding: "18px 20px"
  faq-item-open:
    backgroundColor: "{colors.graphite-2}"
  chip:
    backgroundColor: "transparent"
    textColor: "{colors.text}"
    rounded: "{rounded.chip}"
    padding: "7px 12px"
  badge-recommended:
    backgroundColor: "{colors.lime}"
    textColor: "{colors.ink}"
    rounded: "{rounded.round}"
    padding: "5px 12px"
  input-field:
    backgroundColor: "{colors.stage}"
    textColor: "{colors.text}"
    rounded: "{rounded.chip}"
    height: "48px"
    padding: "12px 14px"
  input-chat:
    backgroundColor: "{colors.stage-2}"
    textColor: "{colors.text}"
    rounded: "{rounded.button}"
    height: "44px"
    padding: "0 16px"
---

# Design System: NEXUSDV

Last updated 2026-12-21: CSS-only hero (WebGL removed), service cards (5 services incl. API e integraciones), portfolio filters with reto/solución, Nosotros section, 4-step process, plan sheets, extended quote form, full footer and /terminos.

## Overview

**Creative North Star: "The Launch Stage", editorial edition.**

One near-black stage with a fine grain texture and a soft vignette, large left-aligned section heads, real project screenshots and one lime accent. Each section answers one buyer question in order: what do you do, can I trust you, how much, how does it work, how do I start.

Page order: Hero → Clientes (logos) → Servicios (cards) → Proyectos (filters + case studies) → Testimonios (bento) → CTA band → Nosotros (text only, no photo) → Proceso (4 stacked cards) → Tecnologías (hub) → Precios (plans with sheets + a medida + comparison + guarantees + correo) → Preguntas → Contacto (lime CTA, quote form, contact rows, full footer). Floating: promo bar (desktop), promo button (mobile), WhatsApp button, Nexo chat.

**Key characteristics**
- Dark stage (#08090B) with graphite surfaces, white hairlines at 10% and 16%, grain overlay at 7% opacity (texture only, colors never change).
- Lime (#C8F135) is the only accent hue; Ink (#0B0F14) on every lime fill. The Christmas promo red is a temporary exception confined to promo elements and disappears with the promo.
- Proxima Nova only (Adobe Fonts kit), 600 for headings, sentence case, tight negative tracking. While the kit loads (non-blocking, font-display swap) text uses `pn-respaldo`, a local Arial face resized to Proxima Nova's measured widths (bold 94 %, regular 98 %) so nothing shifts.
- Proof is only what the owner confirmed: the six delivered projects, real client quotes, and `trayectoria` in `lib/data.ts` (3 years, 20+ projects).
- Prices and plan contents come only from `lib/servicios.ts`; every component (cards, comparison table, Nexo, form options) reads from there.

## Colors

- **Signal Lime** #C8F135: primary actions, active states, focus rings, check marks, the "Recomendado" badge, the closing CTA block. **Lit Lime** #D6F85A for hover. **Lime Wash** rgba(200,241,53,.12) behind focus rings and checks.
- **Stage Black** #08090B page and input wells; **Screen Black** #0C0D10 (`--bg-2`) for the contact form card; **Graphite 1** #111215 cards (case studies, testimonials, plans, comparison); **Graphite 2/3** #17191D / #1F2227 for chat surfaces and nodes.
- **Bright Text** #F2F4EE, **Mist** #A3AAB1 body under headings, **Fog** #89919A captions and meta.
- **Online Green** #2FBF6B: presence status only. **WhatsApp green** #25D366 is used only on the floating WhatsApp button, because it is the recognised brand mark of the channel.
- Error text #FF9F92 / error border #FF8A7A, only in form validation.

**The One Hue Rule.** Lime is the only accent. Green (status, WhatsApp) and promo red are functional, never decorative.

## Typography

- **Section title** `.tit`: 600, clamp(24px, 2.5vw, 34px) base, larger in the editorial override; a white sentence plus an optional grey sentence.
- **Eyebrow** `.eyebrow`: 13.5px 600 lime, sentence case, preceded by a 22px lime dash. One per section head, never uppercase.
- **Closing headline** `.cta__h`: up to clamp(48px, 9vw, 140px), line-height .92, ink on lime.
- **Body** 17px/1.55 (16px on phones); card copy 15–16.5px in Mist.
- **Buttons** 600, 15px.

**The Sentence Case Rule.** No uppercase display or letter-spaced labels. Eyebrows are allowed only in the style above.

## Layout

- 1200px column, 20px safe-area gutters. Sections use generous top padding (clamp(110px, 13vw, 190px)).
- Case studies: 2 columns, 1 under 860px; feature row 3 columns, 1 under 480px.
- Plans: grid of cards; under 960px two columns; under 640px one column. The comparison table scrolls horizontally inside its own box (min-width 760px) so the page never scrolls sideways.
- Contact form: 2 columns (intro / form) → 1 under 860px; fields 2 per row → 1 under 560px.
- Breakpoints: 960px (burger menu), 860px, 640px (stack, full-width CTAs), 560px, 480px.
- `body { overflow-x: hidden }` and `main { overflow-x: clip }` guard against sideways scroll; components must still fit at 360px.

## Components

### Buttons
Lime primary (44px; 48px large), ghost (hairline border), ink (on lime blocks) and ghost-ink. Arrows slide on hover; focus is a 2px lime outline. Primary CTA copy: "Solicitar cotización" (header), "Quiero mi página web" (hero without promo), "Escribir por WhatsApp", "Enviar mensaje".

### Case study card `.cs__c`
Clickable screenshot (desktop + phone overlay) → category · type → name (h3) → one-paragraph description → three facts from `proyecto.datos` → "Ver proyecto" link (opens the live site, with screen-reader text saying so). No invented metrics.

### Plan card
Name, "para quién", price (Figure size), includes list, full-width WhatsApp action. The recommended plan (`destacado`) carries a static lime "Recomendado" pill. The promo plan shows the regular price struck through, the promo price, savings and days left, all computed from `PROMOCION`.

### Plan comparison `.cmp`
A closed `<details>` under the plans: Plan / Ideal para / Páginas / Dominio / Plazo / Precio, generated from `PLANES_WEB`. Apps and systems are not repeated here because their card sits right below. Opens with a plus that becomes a minus.

### Guarantees strip `.garant`
One bordered row of short promises with lime check discs: free quote, design approval before programming, 30 days of free support after launch.

### Social proof bento `.bp`
12-column bento: main quote, two figure tiles (from `trayectoria`), a lime tile for post-launch support, a logos tile and short quotes.

### CTA band `.banda`
Mid-page band after the proof: one sentence, promo-aware primary button, "Ver precios".

### Contact form `.fc`
Name, email, WhatsApp (optional), "¿Qué necesitas?" (options from `OPCIONES_PROYECTO`), message. Inline validation with `aria-invalid` and messages under each field; focus moves to the first error. Honeypot field, rate limit (3 per 15 min per IP) and same-origin check on `/api/contacto`. It emails the team (reply-to the visitor) and never emails the visitor. On success it shows a thank-you with a WhatsApp shortcut and pushes `generate_lead` to the dataLayer.

### Floating elements
- **Nexo FAB** bottom-right; chat full-screen on phones.
- **WhatsApp button** above the FAB, appears after the hero, one-time bubble per session.
- **Promo button** (mobile) while the promo is active; when it shows, the WhatsApp button hides on phones (≤640px) so no more than two floating controls compete.
- **Subscription dialog** appears after 30 s or 70% scroll, never over an open Nexo chat; dismissed per tab session, remembered after subscribing.

### Promo system
`PROMOCION` in `lib/servicios.ts` (start, end, price, plan). Everything promo-related renders only when `promoActiva()` is true; the page regenerates every 5 minutes (`revalidate = 300`), so the promo appears and disappears on its own within 5 minutes of its dates, and the day counter is always real.

## Motion
- Scroll reveal `.rv`: blur-to-sharp rise, 0.9s, `cubic-bezier(.16, 1, .3, 1)`.
- Tech hub pulses travel along the connector lines; hovered nodes turn lime.
- Cards lift 4px on hover; buttons have short color transitions.
- `prefers-reduced-motion`: reveals render in place, pulses and drifts stop.

## Do's and Don'ts

**Do**
- Read prices, plans, page counts and promo data from `lib/servicios.ts` only.
- Use only owner-confirmed proof (`proyectos`, `testimonios`, `trayectoria` in `lib/data.ts`).
- Keep Ink on lime, keep lime the only accent.
- Keep every interactive element reachable by keyboard with a visible lime focus ring, and every image with alt text (or empty alt when decorative).
- Test at 360–390px: no sideways scroll, no more than two floating controls.

**Don't**
- Invent ratings, reviews, client names, results or stats.
- Show a countdown or a promo after its end date.
- Add a second accent hue, uppercase labels or white text on lime.
- Hide content behind hover only (it must work on touch).
