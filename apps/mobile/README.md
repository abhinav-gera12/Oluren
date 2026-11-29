# Oluren

Home care, with the receipt in the open. One Expo codebase for Android, iOS, and web.

Package name: `com.oluren.app`. App name: Oluren. Scheme: `oluren`.

## Setup

From this directory:

```bash
npm install
```

## Android

Connect a device or start an Android emulator, then:

```bash
npm run android
```

That runs `expo start --android`. You can also run `npm start` and open the project in Expo Go on an Android phone.

## iOS

On a Mac, with Xcode and a simulator installed:

```bash
npm run ios
```

That runs `expo start --ios`. A long native iOS build is not required to try the screens: from `npm start`, open the project in Expo Go on an iPhone.

## Expo web

```bash
npm run web
```

That runs `expo start --web` and opens the same screens in a browser.

## Typecheck

```bash
npx tsc --noEmit
```
