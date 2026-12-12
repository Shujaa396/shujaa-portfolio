# Shujaa Hussain — Developer Portfolio

A responsive, light-themed developer portfolio built with **React, Vite, and JavaScript**. It showcases selected projects, industry-specific website demos, technical skills, services, client reviews, and a contact form.

## Live links

- **Portfolio:** https://shujaa-portfolio.vercel.app/
- **GitHub:** https://github.com/Shujaa396
- **LinkedIn:** https://linkedin.com/in/syed-shujaa-hussain-69113b289
- **Email:** webshujaa396@gmail.com

## Features

- Responsive portfolio with a warm light palette, navy typography, and teal accents.
- Project showcase and interactive demo websites:
  - Recruitment / staffing
  - Cleaning services
  - Clinic / healthcare
  - Real estate
  - Restaurant
  - Salon / beauty
- Contact enquiry form with server-side validation.
- Visitor review submission and public display of approved reviews.
- Animated sections and responsive navigation.
- Deployed on Vercel with GitHub-connected deployments.

## Featured full-stack project

- **InventoryHub:** https://inventoryhub-di06v3lha-shujaa396s-projects.vercel.app
- **Source code:** https://github.com/Shujaa396/inventory-management-system
- **Implementation:** Supabase email authentication, PostgreSQL persistence, and Row Level Security policies that isolate each user's inventory.

## Tech stack

- React 19
- Vite
- JavaScript (ES modules)
- CSS
- Framer Motion
- Lucide React and React Icons
- Vercel Functions
- Firebase Admin SDK and Cloud Firestore (server-side API)

## Run locally

Requirements: Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Check, test, and build

```bash
npm run lint
npm test
npm run build
```

The API tests use Node.js's built-in test runner and do not connect to production Firebase or require service-account credentials. The production build is generated in `dist/`.

## Backend configuration

The contact and review forms use same-origin Vercel API routes:

- `POST /api/enquiries` — validates and stores contact enquiries.
- `GET /api/reviews` — returns approved public reviews and rating statistics.
- `POST /api/reviews` — validates and stores new reviews as pending approval.

The API uses Firebase Admin and Cloud Firestore. Configure these variables in the Vercel project for **Production, Preview, and Development**:

| Variable | Purpose |
| --- | --- |
| `FIREBASE_PROJECT_ID` | Firebase project ID |
| `FIREBASE_SERVICE_ACCOUNT_JSON` | Full Firebase Admin service-account JSON; store as a sensitive/encrypted variable |

Never commit service-account JSON, private keys, or other credentials to GitHub. Redeploy after changing environment variables. New reviews are pending until approved by the site owner in Firebase/Firestore.

## Project structure

```text
src/
  components/   # Portfolio sections and forms
  assets/       # Images and other frontend assets
  App.jsx       # Main page composition
  light-theme.css
api/
  enquiries.js  # Contact form API
  enquiries.test.js # Contact API tests
  reviews.js    # Review API
  reviews.test.js # Review API tests
lib/
  firebaseAdmin.js
public/
  demos/        # Standalone industry demo websites
```

## Contact

For website development, frontend/backend work, or project enquiries, email **webshujaa396@gmail.com**.
