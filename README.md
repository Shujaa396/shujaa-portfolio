# Shujaa Hussain — Developer Portfolio

A responsive personal portfolio built with React, Vite, JavaScript, and CSS. It includes project demos, a Firebase-backed contact form and reviews, and a private owner inbox.

## Website requirements

- Node.js 20.19+ or 22.12+
- npm

## Run the website locally

```sh
npm install
npm run dev
```

Vite prints the local URL after the development server starts.

## Verify and build

```sh
npm run lint
npm run build
```

The production-ready files are written to `dist/`.

## Firebase configuration

Create the Firestore database in Firebase project `shujaa-portfolio-manager`, add a Firebase Web App, and set `VITE_FIREBASE_API_KEY` in Vercel. Deploy the included Firestore rules before relying on contact or review submissions. See [FIREBASE_MIGRATION.md](FIREBASE_MIGRATION.md).

## Owner dashboard

After Firebase and Vercel are configured, the verified owner can sign in at `/admin` to manage enquiries and moderate reviews.

## Android app

The Flutter source is in [mobile/](mobile/). Follow [mobile/README.md](mobile/README.md) to generate the Android wrapper, connect Firebase, and build/install it. Background push delivery still requires a configured FCM sender.
