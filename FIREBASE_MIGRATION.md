# Firebase Firestore migration

The portfolio's public contact form and public review list now use Firestore instead of the private Hatchable URL. Hatchable is intentionally left unchanged as a backup.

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

## Security model

- Anyone can submit a new enquiry or a pending review, subject to strict field validation.
- Visitors can read approved reviews only.
- Only the verified owner account `webshujaa396@gmail.com` can read enquiries, moderate reviews, or access mobile notification records.
- Do not change the rules to open read access to enquiries.

## Important remaining work

- The Firestore database and rules must be enabled/deployed in Firebase before the new forms can save data.
- The owner moderation dashboard and the Flutter Portfolio Manager's API integration still need to be moved from Hatchable to Firebase. This change migrates the public website's enquiry submission and approved-review display/submission only.
- Hatchable currently contains zero enquiry records and zero review records, so there are no existing records to import.
- Keep the Hatchable project until the Firebase website and mobile manager are fully tested.
