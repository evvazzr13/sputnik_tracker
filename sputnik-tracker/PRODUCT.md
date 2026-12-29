# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

The primary users are camp administration and counselors working during a children's camp shift. Administration needs a reliable overview and control of the shift; counselors need fast mobile-friendly access to their team, children, attendance, plans, events and duties.

## Product Purpose

Puls is a web application/PWA for managing a children's health camp shift: teams, children, attendance, daily plans, events, night duties, weekends, stage bookings and reports in one place. Success means that administration and counselors can complete daily operational work without duplicating information across paper, spreadsheets and chats.

## Positioning

The product connects the whole shift workflow in one operational loop: shift → teams → children → attendance → plans → events → duties → reports. It is designed for the real daily rhythm of a camp, with role-specific access for administration and counselors and a mobile-first working surface for counselors.

## Operating Context

The product is used during active camp shifts on phones, tablets and desktop computers. Counselors work in motion and need short paths to today's team, children, attendance, plans and events. Administration monitors the shift, maintains users and teams, coordinates events and duties, and exports reports.

## Capabilities and Constraints

The MVP includes administration and counselor roles, shift management, teams and children, daily attendance, day plans, events and team requests, night duties, weekends, stage booking, dashboards, report export, mobile interface/PWA, minimal audit and manual backups. Parent accounts, a full medical journal, meals, ratings, finance, inventory, multi-camp support, offline mode, notifications, 2FA and automated backups are out of scope for this MVP.

The redesign must preserve Firebase, the existing routes, roles, data flows and working functionality. UX improvements may change layout, navigation grouping, states and labels when the underlying operations remain available.

## Brand Commitments

The product brand is **Пульс**. The brand should work across multiple camps and must not be tied to the current camp name. The interface should feel calm, clean and clear, with a friendly visual identity that can use a mascot and subtle celestial or rhythm-related references without becoming childish or noisy.

## Evidence on Hand

- Existing React/Vite application in this repository.
- Product specification and MVP scope in the project documentation.
- Reference images supplied by the user for calm, rounded, mobile-friendly interfaces with mint, green, yellow and sky-blue accents.
- Existing Firebase authentication and Firestore-backed workflows.

## Product Principles

- Make today's operational work visible and easy to complete.
- Keep role-specific information clear without hiding important context.
- Preserve trust: explicit states, clear errors and no invented data.
- Work comfortably on a phone while remaining useful on desktop.
- Use personality to support orientation, not to distract from camp operations.

## Accessibility & Inclusion

The interface should remain readable in bright outdoor conditions, maintain visible keyboard focus, use sufficient contrast, avoid relying on color alone for status, and provide clear labels for controls and recovery from errors.
