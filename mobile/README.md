# Shujaa Portfolio Manager — Android source

This folder contains the Flutter app source. It signs in with Firebase Authentication and reads/writes the same Firestore collections used by the portfolio website.

## Create the Android project wrapper

From a terminal opened in this `mobile` folder:

```powershell
flutter create --platforms=android --org com.shujaa --project-name shujaa_portfolio_manager .
flutter pub get
```

Keep the supplied `lib/main.dart` and `pubspec.yaml` if Flutter asks about existing files.

## Connect Firebase

1. In Firebase Console, open project `shujaa-portfolio-manager`.
2. Ensure Email/Password Authentication and Firestore Database are enabled.
3. Register an Android app with package ID `com.shujaa.shujaa_portfolio_manager`.
4. Download `google-services.json` and place it at `mobile/android/app/google-services.json`. Do not upload this file to GitHub.
5. Configure the Google Services Gradle plugin using the current FlutterFire Android setup instructions. Run `flutterfire configure` after installing FlutterFire CLI and select the existing Firebase project and Android app.
6. Deploy the repository's Firestore rules from the repository root:

   ```powershell
   npm install --global firebase-tools
   firebase login
   firebase deploy --only firestore:rules
   ```

7. Verify the owner email address `webshujaa396@gmail.com` in Firebase Authentication.

## Build and install

```powershell
flutter pub get
flutter run
```

Connect the Android phone with USB debugging enabled, or use `flutter devices` to select the paired device.

## Push notification status

The app requests notification permission, registers an FCM device token, handles foreground messages, and includes a background-message handler. **A push sender still needs to be configured** to send FCM messages when a new enquiry or review is created. Firestore does not automatically send push notifications. The Vercel sender is included in the repository at `api/enquiries.js` and `api/reviews.js`; add the sensitive `FIREBASE_SERVICE_ACCOUNT_JSON` and `FIREBASE_PROJECT_ID` variables to Vercel as described in the root `FIREBASE_MIGRATION.md`. The app must be installed and signed in once so the sender has an FCM device token to target. Never commit service-account JSON/private keys or sender credentials to this repository.

The app is restricted to the verified owner account. Enquiries are never public-readable.
