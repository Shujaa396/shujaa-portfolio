# Firebase + Vercel migration

The portfolio's public contact form and review submissions use server-side Vercel API routes backed by Firebase Firestore. The owner web inbox and Flutter Android manager use Firebase Authentication and Firestore. New submissions are also sent to the owner's Android device through Firebase Cloud Messaging (FCM), once the app is installed and its device token is registered.

Hatchable is intentionally left unchanged as a backup.

## One-time Firebase setup

1. Open Firebase Console and select `shujaa-portfolio-manager`.
2. Enable **Authentication → Sign-in method → Email/Password**.
3. Create **Firestore Database** in production mode. Choose a region close to your users.
4. Add a Firebase **Web app** under Project settings → General → Your apps. Copy its Web API key.
5. Confirm the owner account `webshujaa396@gmail.com` exists and its email is verified.
6. Under Project settings → Service accounts, generate a private key for the Firebase Admin SDK. Keep this JSON private; never upload it to GitHub or send it in chat.
7. In Google Cloud Console for this Firebase project, ensure the **Firebase Cloud Messaging API** is enabled.

## One-time Vercel setup

In the existing Vercel project `shujaa-portfolio`, add these environment variables:

| Variable | Value | Target |
|---|---|---|
| `VITE_FIREBASE_API_KEY` | Firebase Web app API key | Production, Preview, Development |
| `FIREBASE_PROJECT_ID` | `shujaa-portfolio-manager` | Production, Preview, Development |
| `FIREBASE_SERVICE_ACCOUNT_JSON` | Entire Firebase Admin service-account JSON | Production (and Preview if you test preview deployments) |

Set `FIREBASE_SERVICE_ACCOUNT_JSON` as a sensitive/encrypted variable in Vercel. Do not put the private key in a `VITE_*` variable. Redeploy after adding variables.

The Vercel API routes `/api/enquiries` and `/api/reviews` validate and save public submissions using Firebase Admin. They then write a private notification-history record and send an FCM push to registered mobile devices. If no device has registered yet, the enquiry/review is still saved normally.

## Deploy Firestore rules

From the repository root:

```powershell
npm install
npm install --global firebase-tools
firebase login
firebase deploy --only firestore:rules
```

The included `.firebaserc` targets `shujaa-portfolio-manager`. Confirm the project selection before deploying. The rules intentionally block public client-side writes; the Vercel API uses the server-only Admin SDK, which bypasses client rules. Visitors can read approved reviews only. Enquiries remain owner-only.

## Owner web inbox

After the deployment and Firebase setup, open:

`https://shujaa-portfolio.vercel.app/admin`

Sign in with the verified owner account `webshujaa396@gmail.com`. The Enquiries tab lists private contact requests and lets the owner mark them contacted/closed or reply by email. The Reviews tab allows approval/rejection and a public owner reply. The page uses Firebase Authentication ID tokens for owner-only Firestore access.

## Android manager

Flutter source is in `mobile/`. Follow [mobile/README.md](mobile/README.md) to create the Android project wrapper, add the Firebase Android configuration locally, and build/install the app.

The app:
- Signs in with the verified owner account.
- Streams enquiries and reviews from Firestore.
- Updates enquiry status and moderates reviews.
- Registers its FCM token in the owner-only `mobile_devices` collection.
- Displays foreground and background FCM notifications and notification history.

After the Android app is installed and signed in once, new website enquiries and reviews can trigger FCM pushes even when the app is backgrounded or closed, subject to Android notification permission and device battery/background restrictions.

## Credentials and billing

Never commit `google-services.json`, Firebase service-account JSON/private keys, FCM credentials, or other secrets. Configure them only in Firebase/Vercel consoles. This architecture uses Firebase Authentication, Firestore, and FCM plus Vercel Functions; it does not require the Hatchable paid public-visibility upgrade. Monitor free-tier quotas and Vercel function limits.

Hatchable currently contains zero enquiry records and zero review records, so there are no existing records to import. Keep Hatchable as a backup until the Firebase site and Android app have been tested end to end.
