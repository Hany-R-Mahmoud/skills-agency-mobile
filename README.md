# Skills Agency Mobile

Native mobile app for The Agency, built with Expo, Expo Router, and React Native.

This repository is intentionally scoped to the mobile app only. It contains the app source, bundled assets, and the Android project used to generate release APKs.

## Tech Stack

- Expo SDK 54
- React Native 0.81
- Expo Router
- TypeScript

## Project Structure

```text
app/           Expo Router screens
components/    Shared UI building blocks
constants/     Design tokens and constants
context/       App-wide providers
data/          Structured content used by the app
hooks/         Reusable hooks
lib/           Selectors, assets, and shared app types
assets/        Images, icons, splash, and portraits
android/       Native Android project for device builds and release APKs
```

## Prerequisites

- Node.js 20+
- `pnpm`
- Android Studio with Android SDK installed
- Java 17

## Getting Started

```bash
pnpm install
pnpm start
```

This starts the Expo development server. From there you can run the app in an Android emulator, on a connected device, or in Expo Go where supported.

## Run on Android

```bash
pnpm android
```

This builds and launches the app on a connected Android device or emulator using the committed native Android project.

## Generate a Release APK

Install dependencies first:

```bash
pnpm install
```

If you need to regenerate the Android project from Expo config, run:

```bash
pnpm prebuild:android
```

Then build the release APK:

```bash
pnpm apk:release
```

The generated APK will be written to:

```text
android/app/build/outputs/apk/release/app-release.apk
```

## Type Checking

```bash
pnpm typecheck
```

## Notes

- The app resolves downloadable pack links to the live website at [skills-agency.vercel.app](https://skills-agency.vercel.app/).
- Build artifacts, local machine metadata, and generated APK files are ignored by Git on purpose.

## Apex Yard portfolio snapshot

- Status: showcase
- Category: Mobile
- Source of truth: [docs/portfolio.json](docs/portfolio.json)

This section is maintained from repository evidence and should be updated with docs/portfolio.json when the project changes.
