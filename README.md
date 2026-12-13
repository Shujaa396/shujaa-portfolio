# Shujaa Hussain — Developer Portfolio

A responsive developer portfolio built with **React 19, Vite, and JavaScript**. It presents selected projects, industry-focused website demos, technical skills, services, visitor reviews, and a contact form.

## Live links

- **Portfolio:** https://shujaa-portfolio.vercel.app/
- **GitHub:** https://github.com/Shujaa396
- **LinkedIn:** https://linkedin.com/in/syed-shujaa-hussain-69113b289
- **Email:** webshujaa396@gmail.com

## What the portfolio includes

- Responsive layouts with a light visual theme, navy typography, and teal accents.
- Selected projects and interactive demos for recruitment, cleaning services, healthcare, real estate, restaurants, and salons.
- Contact enquiry form backed by a server-side API.
- Visitor review submissions, pending approval before public display.
- Animated page sections and responsive navigation.
- Vercel deployment connected to the GitHub repository.

## Featured project: InventoryHub

- **Live application:** https://inventoryhub-di06v3lha-shujaa396s-projects.vercel.app
- **Source code:** https://github.com/Shujaa396/inventory-management-system
- **Backend:** Supabase email authentication and PostgreSQL persistence.
- **Data security:** Row Level Security policies isolate each user's inventory.

## Technology stack

| Area | Technologies |
| --- | --- |
| Frontend | React 19, Vite, JavaScript, CSS |
| UI and motion | Framer Motion, Lucide React, React Icons |
| Serverless backend | Vercel Functions |
| Portfolio data | Firebase Admin SDK, Cloud Firestore |
| Featured app backend | Supabase, PostgreSQL |

## Run locally

**Requirements:** Node.js 20+ and npm.

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Validate and build

```bash
npm run lint
npm run build
```

The production build is generated in the `dist/` directory.

## Backend API

The portfolio uses same-origin Vercel API routes:

| Method | Endpoint | Purpose |
| --- | --- | --- |
| POST | `/api/enquiries` | Validates and stores contact enquiries. |
| GET | `/api/reviews` | Returns approved reviews and rating statistics. |
| POST | `/api/reviews` | Validates and stores new reviews for approval. |

### Environment configuration

The API uses Firebase Admin and Cloud Firestore. Configure these variables in the Vercel project for **Production, Preview, and Development**:

| Variable | Purpose |
| --- | --- |
| `FIREBASE_PROJECT_ID` | Firebase project ID |
| `FIREBASE_SERVICE_ACCOUNT_JSON` | Firebase Admin service-account JSON |

Treat the service-account JSON as a secret. Never commit credentials, private keys, or environment files containing secrets to the repository. Redeploy after changing environment variables. New reviews remain pending until approved by the site owner in Firebase/Firestore.

## Repository structure

```text
src/
  components/   # Portfolio sections and forms
  assets/       # Images and frontend assets
  App.jsx       # Main page composition
  light-theme.css
api/
  enquiries.js  # Contact enquiry API
  reviews.js    # Review API
lib/
  firebaseAdmin.js
public/
  demos/        # Standalone industry demo websites
```

## Contact

For website development, frontend/backend work, or project enquiries, email **webshujaa396@gmail.com**.
