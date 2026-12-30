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
  unit: '12px'
  page: '36px desktop / 12px mobile'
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

# Design

<!-- impeccable:design-map -->
Colors: primary #253A82, primaryDeep #1B2B65, ground #F7F8FC, surface #FFFFFF, mint #E3FC87, sky #C0E0FF, signal #FFB2F7, electricBlue #88A2FF, violet #AB9DFF, danger #FFB2F7
Spacing: 12px within groups, 24px between related groups, 36px for major page separation; page padding 12px mobile, 24px tablet, 36px desktop
Radius: sm 12px, md 16px, lg 24px
Don't:
- Don't use decorative gradients as the main interaction.
- Don't make the interface look like a children's game or a medical monitor.
- Don't use color as the only status signal.
Do:
- Do keep the primary action visible beside the result it changes.
- Do show today's rhythm and attention states near the top of role dashboards.
- Do use the Activity icon and Pulse color mark in login, empty states and guidance.
- Do preserve the existing route and role model.
Map: src/index.css
Full: .impeccable/design-full.md (read a section when you need its detail)
