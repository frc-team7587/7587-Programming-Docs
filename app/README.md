# Team 7587 Programming Handbook

This is the website app folder. It uses React, TypeScript, and Vite. Guide links open real app pages (for example, `/guides/kraken`) instead of opening Markdown files directly. The production build is a static site that can be hosted on Firebase Hosting and connected to a custom domain later.

## Run it on your computer

1. Install the current Node.js LTS release from [nodejs.org](https://nodejs.org/) if it is not installed.
2. Open a terminal in this `app` folder.
3. Run `npm install` once.
4. Run `npm run dev`, then open the local address Vite prints (usually `http://localhost:5173`).

To make a production build, run `npm run build`. The finished site is placed in `app/dist`.

## Add a guide page

1. Make a new file in `src/pages`, such as `SwerveGuidePage.tsx`. Use `KrakenGuidePage.tsx` as the simple example.
2. Add the guide's title, URL path, description, and card color to `src/data/guides.ts`.
3. Add a route for the new page in `src/App.tsx`.

The `// ADD A GUIDE...` comments in those files mark the exact spots. This keeps guide content in its own page and the home page cards in one easy-to-find list.

## Publish with Firebase Hosting (Google)

The Firebase Hosting config is already included. From this folder:

1. Create a Firebase project in the [Firebase Console](https://console.firebase.google.com/).
2. Install the Firebase command line tools once: `npm install -g firebase-tools`.
3. Sign in: `firebase login`.
4. Connect this app to your Firebase project: `firebase use --add` (choose the project and save an alias).
5. Build and publish: `npm run build` followed by `firebase deploy --only hosting`.

Firebase gives the site a public URL. A custom domain can be connected later in the Firebase Hosting console; you do not need to choose or buy one now.
