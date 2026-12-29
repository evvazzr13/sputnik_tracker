---
colors:
  primary: '#253A82'
  primaryDeep: '#1B2B65'
  ground: '#F7F8FC'
  surface: '#FFFFFF'
  mint: '#E3FC87'
  sky: '#C0E0FF'
  signal: '#FFB2F7'
  electricBlue: '#88A2FF'
  violet: '#AB9DFF'
  danger: '#FFB2F7'
typography:
  body: 'Trebuchet MS, ui-rounded, ui-sans-serif, system-ui, sans-serif'
  heading: 'Trebuchet MS, ui-rounded, ui-sans-serif, system-ui, sans-serif'
rounded:
  sm: '12px'
  md: '16px'
  lg: '24px'
spacing:
  unit: '4px'
  page: '32px'
components:
  card:
    backgroundColor: '#FFFFFF'
    textColor: '#27362E'
    rounded: '{rounded.md}'
    padding: '24px'
  button-primary:
    backgroundColor: '{colors.primary}'
    textColor: '#FFFFFF'
    rounded: '{rounded.sm}'
    height: '44px'
---

## Overview

Пульс — спокойная рабочая система для администрации и вожатых детского лагеря. Интерфейс показывает текущий день как живую карту: действия остаются стандартными и понятными, а тонкая линия ритма связывает команду, внимание, план и ближайшие события.

## Colors

Use a very light neutral ground for the application shell and white surfaces for work areas. Deep blue is the primary action and navigation color. Electric blue, light blue, mint, pink and soft violet are the accent family. Neon green marks positive activity and attention. Pink is reserved for errors, warnings or expressive highlights. Never rely on color alone for attendance or status.

## Typography

Use the rounded system-friendly Trebuchet MS stack for a softer working voice without reducing legibility. Headings are bold with tight tracking and short line lengths. Body text stays at readable sizes and labels are plain Russian action words.

## Layout

Desktop uses a compact top bar, a left navigation rail and a spacious content column. Mobile uses the same top bar, a compact menu and a five-item bottom navigation. The first viewport prioritizes role-specific work: counselor today, administration current-shift state. Keep more space above headings than below them and align related values on a shared rhythm.

## Elevation & Depth

Use a light border and a soft green-tinted shadow for work cards. Avoid hard offset shadows. Emphasize active navigation with a mint surface instead of a heavy filled block.

## Shapes

Cards use generous 16px rounding, login surfaces use 30px rounding, controls use 12px rounding, and status badges use full pills. The mascot is a static inline SVG character: a calm blue shift companion with a soft cap, friendly face, lime pulse scarf and pink signal badge. It has no orbit, planet or animation and appears only where orientation benefits from personality.

## Components

Buttons, inputs, cards, badges, tables, navigation links and empty states use the shared global tokens in `src/index.css`. The mascot component lives at `src/components/PulseMascot.jsx`. The signature motion is a restrained pulse scan and orbit; respect reduced-motion preferences.

## Do's and Don'ts

- Do keep the primary action visible beside the result it changes.
- Do show today's rhythm and attention states near the top of role dashboards.
- Do use the mascot in login, empty states and guidance, not inside every card.
- Do preserve the existing route and role model.
- Don't use decorative gradients as the main interaction.
- Don't make the interface look like a children's game or a medical monitor.
- Don't use color as the only status signal.
