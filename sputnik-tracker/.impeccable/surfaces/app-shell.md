---
version: 1
slug: "app-shell"
primary_target: "app-shell"
related_targets: []
---

# Пульс app shell

## Scope

Full visual redesign of the existing React/Vite camp operations app: login, role-based shell, administration surfaces, counselor surfaces, forms, tables, statuses and mobile navigation. Firebase, routes, roles, data flows and operations remain intact.

## Mode

Operate

## Audience

Counselors working on phones during an active shift and administration monitoring the current shift on desktop or tablet.

## Job

A counselor should see and complete today's team work quickly. An administrator should see the current shift state, what requires attention, today's rhythm and the shift summary without losing access to detailed operations.

## Proof

The redesigned shell must make the right role-specific work visible in the first viewport, retain existing navigation and actions, preserve readable states and provide a clear mobile path for attendance, plans, events and duties.

## Constraints

Keep existing functionality, Firebase behavior, routes, roles, Russian product language and data model. Improve layout, navigation grouping, states, labels and responsive behavior. Use the brand name Пульс and create a calm, clean visual system with a friendly mascot. Do not invent operational data or claims.

## Direction contract

### THESIS

Пульс показывает день как живую карту: рабочие действия остаются стандартными и понятными, а одна линия ритма связывает команду, внимание, план и ближайшие события.

### OWN-WORLD

Мятно-зелёное поле, белые рабочие поверхности, мягкие небесные оттенки и жёлтые точки событий. Типографика спокойная и читаемая; тонкая линия Пульса проходит через сводки и состояния как единый signature move, не заменяя таблицы, формы или навигацию.

### STORY

Вожатый открывает Пульс и сразу видит свою команду, сегодняшний план, ближайшее событие и то, что требует действия. Администратор видит состояние смены, предупреждения, сегодняшний ритм и сводку по командам, затем переходит в подробную операцию.

### FIRST VIEWPORT

Стандартный верхний shell с логотипом Пульса, ролью и текущей сменой; слева на desktop обычная навигация, на mobile нижняя навигация и компактное меню. В рабочей области первым стоит role-specific summary, затем attention list и timeline/rhythm strip с сегодняшними событиями. Маскот Пульса появляется в login и empty states, а не в каждом блоке.

### FORM

Карта ритма, выбор Impeccable; seed:4b80a5196ae66970. Одна живая линия Пульса связывает состояния, но организация остаётся рабочей веб-навигацией и стандартными компонентами Operate.

### FINISH

unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Open decisions

Exact mascot drawing and the final product wordmark will be authored during implementation and should remain subtle enough for administration to trust the tool.
