# Workspace

## Overview

pnpm workspace monorepo using TypeScript. Each package manages its own dependencies.

## Stack

- **Monorepo tool**: pnpm workspaces
- **Node.js version**: 24
- **Package manager**: pnpm
- **TypeScript version**: 5.9
- **API framework**: Express 5
- **Database**: PostgreSQL + Drizzle ORM
- **Validation**: Zod (`zod/v4`), `drizzle-zod`
- **API codegen**: Orval (from OpenAPI spec)
- **Build**: esbuild (CJS bundle)

## Key Commands

- `pnpm run typecheck` — full typecheck across all packages
- `pnpm run build` — typecheck + build all packages
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- `pnpm --filter @workspace/api-server run dev` — run API server locally

See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.

## Artifacts

### API Server (`artifacts/api-server`)
Express 5 REST API with Drizzle ORM and PostgreSQL.

### The Agency Mobile (`artifacts/mobile`)
Premium Expo/React Native mobile app — AI agent directory platform.
- **Stack**: Expo SDK 54, Expo Router v6, React Native
- **Design**: Dark-first cinematic aesthetic. Fonts: Syne (display), Manrope (body), JetBrains Mono (labels). NEVER use Inter.
- **Theme**: Dark/light/system via ThemeContext + AsyncStorage persistence
- **Colors**: `constants/colors.ts` — Agency dark/light tokens. 6 accent colors: cyan/amber/coral/green/purple/gold
- **Data**: `data/skills.json` — 19 agents across 6 departments. No backend.
- **Navigation**: 5-tab layout (HQ, Departments, Agents, Packs, Settings) + dynamic routes for department/[slug] and agent/[id]
- **Key packages**: expo-linear-gradient, expo-haptics, expo-blur, @expo-google-fonts/syne, @expo-google-fonts/manrope, @expo-google-fonts/jetbrains-mono, @react-native-async-storage/async-storage

### Mockup Sandbox (`artifacts/mockup-sandbox`)
Vite-based component preview server for canvas design work.
