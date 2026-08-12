# Arnav Saini Portfolio Project Guide

This guide helps AI agents (like Claude or Gemini) understand the portfolio project structure, tech stack, build commands, and coding guidelines.

## Tech Stack Overview
- **Framework**: Next.js 16.3.0 (React 19.2.8) with App Router.
- **Styling**: Tailwind CSS v4 (configured via `@tailwindcss/postcss`) with custom CSS variables in `app/globals.css`.
- **Animations**: Framer Motion 13 for fluid, physics-based scroll triggers and UI transitions.
- **Components**:
  - `Hero`: Interactive greeting fade-in with scroll-linked opacity/transform transitions.
  - `PhoneScene`: Main custom interactive visual showcase (likely rendering 3D/canvas mockup devices).
  - `WorkAndCTA`: Portfolio project grid and contact section.

## Development & Build Commands
- Run development server: `npm run dev`
- Run production build: `npm run build`
- Start built production server: `npm run start`
- Run linter (ESLint): `npm run lint`

## Code Guidelines & Standards
- **React Components**: Use Functional Components with TypeScript. Mark client-side component files with `"use client";` at the very top.
- **CSS / Styling**:
  - Leverage Tailwind CSS classes for utility-first styling.
  - Follow the custom variables and theme tokens defined in `app/globals.css`.
  - Maintain the existing polished dark-mode aesthetic (vibrant colors/gradients, smooth micro-animations).
- **TypeScript**:
  - Ensure strict typing. Avoid using `any` type.
  - Export types/interfaces where appropriate.
- **Next.js conventions**:
  - All page routes belong inside the `/app` directory.
  - Next.js 16/React 19 rules apply. Keep track of package compatibility when installing dependencies.
