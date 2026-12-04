# Team 7587 Programming Handbook

This is the website app folder. It uses React, TypeScript, and Vite. Guide links open real app pages (for example, `/guides/kraken`) instead of opening Markdown files directly. The production build is a static site that can be hosted on Firebase Hosting and connected to a custom domain later.

## Run it on your computer

1. Install the current Node.js LTS release from [nodejs.org](https://nodejs.org/) if it is not installed.
2. Open a terminal in this `app` folder.
3. Run `npm install` once.
4. Run `npm run dev`, then open the local address Vite prints (usually `http://localhost:5173`).

To make a production build, run `npm run build`. The finished site is placed in `app/dist`.

## Edit a motor guide

The lesson text lives in `guides/Kraken/` and `guides/REV/` at the repository root. Edit the existing Markdown or MDX file to change a lesson. To add a sidebar topic, copy a topic folder under the same platform and give it a new name. Keep one `.md` or `.mdx` file per folder. Its first line (`# Topic title`) names the sidebar link. Separate blocks with blank lines. In legacy Markdown lessons, a block starting with a number and a period becomes a subheading. Put source URLs in an optional `sources.txt` beside the note, one URL per line.

## Sidebar order

Edit `guides/Kraken/order.txt` or `guides/REV/order.txt` to rearrange lessons. Write a heading such as `# Intake roller`, then list its exact topic folder names, one per line. Move a folder name to another heading to regroup its lesson while keeping its URL. Unlisted folders appear alphabetically under More lessons.

## Website styling

The main `src/styles.css` imports the smaller stylesheets in `src/styles/`.

| File | What to edit |
| --- | --- |
| `base.css` | Fonts, shared colors, and the page background |
| `layout.css` | Header, footer, logo, and page spacing |
| `home.css` | Homepage banner and resources |
| `cards.css` | Motor and example cards |
| `guides.css` | Sidebar, articles, and interactive lesson styles |
| `buttons.css` | Shared button styles |
| `settings.css` | Settings dropdown and checkboxes |
| `arrows.css` | Pixel and standard arrow icons |
| `preferences.css` | Dark mode and readable font overrides |

## Interactive lessons (MDX)

Use `.mdx` for new lessons that need standard Markdown formatting, fenced code blocks, or React components. See `guides/Kraken/example/example.mdx` for a working example. Keep the title on the first line, then import any components you need from `../../../app/src/components/`. Use Markdown headings such as `## Java example` and regular fenced code blocks with a language name such as `java`.

The included `Quiz` component takes a question, an array of options, and a zero-based correct-answer index. New interactive components can be added in `app/src/components/` and imported into any MDX lesson. Restart Vite after changing its configuration.

`src/App.tsx` routes both platforms to `src/pages/MotorGuide.tsx`, which draws the sidebar and selected article. `src/data/guideTopics.ts` uses Vite to import the notes as plain text and group them by platform. The folder name identifies the topic in the URL. To change the home page card descriptions, edit `src/data/guides.ts`.

## Publish with Firebase Hosting (Google)

The Firebase Hosting config is already included. From this folder:

1. Create a Firebase project in the [Firebase Console](https://console.firebase.google.com/).
2. Install the Firebase command line tools once: `npm install -g firebase-tools`.
3. Sign in: `firebase login`.
4. Connect this app to your Firebase project: `firebase use --add` (choose the project and save an alias).
5. Build and publish: `npm run build` followed by `firebase deploy --only hosting`.

Firebase gives the site a public URL. A custom domain can be connected later in the Firebase Hosting console; you do not need to choose or buy one now.
