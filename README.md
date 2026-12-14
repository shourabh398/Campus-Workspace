# Campus Workspace — MP5 & MP6

A responsive React single-page application for institutional students to manage private cloud notes.

## Features

- Public landing page, login, registration and 404 page.
- React Router routes: `/`, `/login`, `/register`, `/dashboard`, `/notes`.
- Reusable UI primitives inspired by ShadCN/ui: Button, Card, Input and Alert.
- Responsive desktop/mobile layout and active navigation state.
- Firebase email/password authentication.
- Institutional email validation for `@ac.bd` and subdomains such as `@iiuc.ac.bd`.
- Email verification before access to private pages.
- Persistent Firebase authentication state.
- Firestore notes CRUD: create, list, edit and delete.
- User-specific note queries and Firestore Security Rules.
- Firebase configuration loaded from environment variables.

## Requirements

- Node.js 18 or newer
- npm
- A Firebase project

## 1. Install dependencies

```bash
npm install
```

## 2. Configure Firebase

1. Open the Firebase Console and create a project.
2. Add a Web App to the project and copy its configuration.
3. In Firebase Authentication, enable **Email/Password**.
4. In Firestore Database, create a database.
5. Copy `.env.example` to `.env`.
6. Put your Firebase Web App values into `.env`.

Example:

```env
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
```

Never commit `.env`. The `.gitignore` file excludes it. Only commit `.env.example` with placeholder values.

## 3. Publish Firestore Security Rules

Open Firebase Console → Firestore Database → Rules. Copy the contents of `firestore.rules` and click **Publish**.

The rules permit access only to authenticated, email-verified institutional users. A user can read, update or delete only notes whose `userId` matches their Firebase UID. The rules allow only the `notes` collection documents described in the assignment.

## 4. Run locally

```bash
npm run dev
```

Open the local URL shown by Vite, usually `http://localhost:5173`.

After changing `.env`, stop and restart the Vite server.

## 5. Build for production

```bash
npm run build
npm run preview
```

The production files are generated in `dist/`.

## 6. Deploy

### Vercel
1. Push this project to a GitHub repository.
2. Import the repository into Vercel.
3. Add every `VITE_FIREBASE_*` value from your local `.env` under Vercel Project Settings → Environment Variables.
4. Deploy.
5. Add the deployed domain to Firebase Authentication → Settings → Authorized domains.
6. Test registration, verification, login, refresh, notes CRUD and sign-out on the deployed site.

For a static SPA deployment, add a `vercel.json` rewrite (included below) so client-side routes load correctly.

## Data model

Firestore collection: `notes`

Each document contains exactly:
- `title`: string
- `content`: string
- `userId`: Firebase Authentication UID (string)
- `createdAt`: Firestore Timestamp

## Route plan

| Route | Access | Purpose |
|---|---|---|
| `/` | Public | Landing page |
| `/login` | Public | Institutional login |
| `/register` | Public | Registration |
| `/dashboard` | Protected | Workspace overview |
| `/notes` | Protected | Notes CRUD |
| `*` | Public fallback | Not-found page |

## Testing checklist

- [ ] Register with an `@iiuc.ac.bd` or other valid `@ac.bd` institutional email.
- [ ] Registration with a non-institutional email is rejected.
- [ ] Verification email is received.
- [ ] Unverified user cannot enter `/dashboard` or `/notes`.
- [ ] Verified user can sign in.
- [ ] Refreshing a protected page preserves the valid session.
- [ ] User can create a note.
- [ ] User can view and search their notes.
- [ ] User can edit a note.
- [ ] User can delete a note.
- [ ] A second account cannot read or modify the first user's notes.
- [ ] Sign-out prevents access to protected routes.
- [ ] Mobile and desktop layouts work.
- [ ] All routes work on the deployed domain.

## AI-assisted development log — personalize before submission

> This is a template. Replace the bracketed parts with what you actually did and tested. Do not claim tests you have not performed.

### 1. Task understanding
I reviewed the MP5–MP6 requirements and identified the required React SPA pages, institutional authentication, email verification, private notes CRUD, Firestore rules and deployment deliverables.

### 2. AI assistance used
I used an AI assistant to help plan the component structure, explain React Router and Firebase integration, draft reusable UI components, and review the Firestore access-control logic. I reviewed and adapted the generated code.

### 3. Implementation decisions
I used Vite and React, React Router for navigation, reusable UI components, Firebase Authentication for account management and Firestore for user-owned notes. Firebase configuration is read from environment variables.

### 4. Testing performed
I tested: [write the exact registration, verification, login, refresh, CRUD, security and responsive tests you personally completed].

### 5. One error investigated and fixed
Problem: [describe a real error you encountered].
Investigation: [explain how you found the cause].
Fix: [describe the code/configuration change].

### 6. Personal reflection
I learned how a React SPA is organized, how authentication state controls protected routes, how Firestore stores user-specific documents, and why server-side security rules are necessary even when the interface checks permissions.

## Important submission notes

- Extend your earlier Secure Login Portal and Notes project if your instructor expects continuity. Merge/adapt these files into that existing project rather than submitting an unrelated application.
- Do not include `node_modules`, `dist` (unless requested), or the real `.env` in the ZIP.
- Add your real GitHub repository URL and deployed URL to your final submission.
- Review and understand every component before your demonstration.
