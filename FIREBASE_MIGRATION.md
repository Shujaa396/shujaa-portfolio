# Firebase Firestore migration

The public contact form, review submission/display, and owner web inbox are being moved from the private Hatchable backend to Firebase. Hatchable is intentionally left unchanged as a backup.

## One-time Firebase setup

1. Open Firebase Console and select `shujaa-portfolio-manager`.
2. Open **Build → Firestore Database** and create the database in production mode. Choose a region close to your users (Singapore is a reasonable option if available).
3. Open **Project settings → General → Your apps**. Add a **Web app** if one does not already exist.
4. Copy the Web API key from the Web app's Firebase config.
5. In Vercel, open the existing `shujaa-portfolio` project → **Settings → Environment Variables**. Add `VITE_FIREBASE_API_KEY` with that Web app API key for Production, Preview, and Development. Redeploy after adding it.
6. From this repository's root folder, run:

   ```bash
   npm install
   npm install --global firebase-tools
   firebase login
   firebase deploy --only firestore:rules
   ```

   The included `.firebaserc` targets `shujaa-portfolio-manager`. Confirm that this is the intended Firebase project before deploying rules.

## Owner inbox

After the site is deployed and the Firestore database/rules are configured, open `https://shujaa-portfolio.vercel.app/admin`.

- Sign in with the verified Firebase owner account `webshujaa396@gmail.com`.
- The Enquiries tab lists private contact requests and lets the owner mark them contacted/closed or reply by email.
- The Reviews tab lists pending and approved reviews, allows approval/rejection, and supports a public owner reply.
- The page uses Firebase Authentication ID tokens for owner-only Firestore requests. It does not store the password or persist the session after a page refresh.
- Never make enquiry reads public.

## Security model

- Anyone can submit a new enquiry or a pending review, subject to strict field validation.
- Visitors can read approved reviews only.
- Only the verified owner account `webshujaa396@gmail.com` can read enquiries, moderate reviews, or access mobile notification records.
- Do not change the rules to open read access to enquiries.

## Still required for the Android manager

The Flutter Portfolio Manager has not yet been migrated in this change. The app needs Firebase Authentication + Firestore access, and background notifications need a configured push sender (Firebase Cloud Messaging or OneSignal). Do not commit `google-services.json`, service-account private keys, OneSignal REST keys, or other credentials to GitHub. Configure those privately in the relevant Firebase/Vercel consoles.

Hatchable currently contains zero enquiry records and zero review records, so there are no existing records to import. Keep the Hatchable project until the Firebase website and mobile manager are fully tested.
