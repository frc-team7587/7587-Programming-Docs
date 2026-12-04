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

**Live website:** [frc-7587-programming-docs.web.app](https://frc-7587-programming-docs.web.app/)

**Firebase project ID:** `frc-7587-programming-docs`

Firebase stores the built website on Google's servers. Anyone with the link can access it, even when your computer is turned off. The URL stays the same after updates.

| Location | What it contains |
| --- | --- |
| Local repository | The source files you edit in VS Code |
| GitHub | The source code shared with the team |
| Firebase Hosting | The published version visitors see |

### Publish an update

Run all commands from the `app` folder. Preview your changes locally first with `npm run dev` (stop the server with Ctrl+C).

```powershell
npm run build
firebase deploy --only hosting
```

Wait for a successful build before deploying. The build compiles the TypeScript, React, and MDX lessons into `dist/`. Firebase uploads that folder and publishes a new release. Open the Hosting URL printed in the terminal to check your changes.

Saving a file, committing, or pushing to GitHub does not currently update the live site automatically. You must build and deploy again, even when you only change a lesson or image.

### Set up Firebase on a new computer

1. Clone the team's repository and open its `app` folder in a terminal.
2. Install dependencies and the Firebase CLI, then sign in with a Google account that has access to the team's Firebase project.

   ```powershell
   npm ci
   npm install -g firebase-tools
   firebase --version
   firebase login
   firebase projects:list
   ```

3. Check the selected project with `firebase use`. If the project has not been linked on this checkout, run `firebase use --add`, select `frc-7587-programming-docs`, and enter `default` as the alias. The `.firebaserc` file records this selection and can be shared through GitHub.
4. Follow the publish commands above whenever you want to update the site.

`firebase.json` already sets the hosting directory to `dist` and redirects application routes to `index.html` so direct links to guide pages work. There is no need to run `firebase init` again.

### Firebase command reference

| Command | What it does |
| --- | --- |
| `npm install -g firebase-tools` | Installs or updates the Firebase CLI |
| `firebase --version` | Checks the installed CLI version |
| `firebase login` | Signs in to Google |
| `firebase logout` | Signs out of the Firebase CLI |
| `firebase login --reauth` | Refreshes an expired sign-in |
| `firebase projects:list` | Lists projects available to your account |
| `firebase use` | Shows the selected project and aliases |
| `firebase use --add` | Links a project to the current checkout |
| `npm run build` | Builds the current website into `dist/` |
| `npm run preview` | Previews the production build locally |
| `firebase deploy --only hosting` | Publishes the built site |
| `firebase deploy --only hosting --project frc-7587-programming-docs` | Publishes explicitly to the team's project |
| `firebase hosting:channel:deploy preview` | Publishes a temporary preview URL for testing |
| `firebase hosting:channel:list` | Lists preview channels |
| `firebase --help` | Shows available Firebase commands |

Build before publishing to a preview channel as well. Preview links are public to anyone who has the URL.

### Troubleshooting

- If `firebase` is not recognized, verify that Node.js and npm work, then reinstall the CLI.
- If you installed Node through `fnm` and npm is missing in PowerShell, run `fnm env --use-on-cd --shell powershell | Out-String | Invoke-Expression` to initialize the current terminal.
- If Node 26 causes engine or dependency errors, use Node 24 LTS. With `fnm`, run `fnm install 24`, `fnm use 24`, then `npm install -g firebase-tools` again.
- If you get a permission error, check the account with `firebase projects:list` and ask the project owner to grant hosting access to your own account.
- If your changes do not appear, ensure `npm run build` succeeded, deploy again, and refresh the live page.
- If a release breaks the website, open Hosting in the [Firebase Console](https://console.firebase.google.com/), find a working release in the release history, and use its rollback option.

### Hosting costs and long-term maintenance

The project's free Spark plan provides 10 GB of Hosting storage and 10 GB of data transfer per month. It includes the `web.app` address and HTTPS. There is no fixed expiration date while the project remains active and within Firebase's terms and limits.

If storage fills up, new deployments are blocked until space is freed. If monthly transfer is exhausted, the site can temporarily become unavailable until the next month. Check usage and manage old releases from the Firebase Console. See [Firebase Hosting quotas and pricing](https://firebase.google.com/docs/hosting/usage-quotas-pricing) for current limits.

Give future programming leads access to both the team's GitHub repository and Firebase project through the project's Users and permissions settings. Each maintainer should use their own Google account. A custom domain can also be connected through Firebase later.

### Automatic deployments (optional)

Firebase supports [GitHub Actions integration](https://firebase.google.com/docs/hosting/github-integration), which can build and deploy automatically when changes are merged into `main`. This would let future maintainers publish through GitHub. Until the workflow is configured, use manual deployments.

### Google Search

The site is public immediately after deployment. To request inclusion in Google Search, add its URL to [Google Search Console](https://search.google.com/search-console/) as a URL-prefix property. If using HTML tag verification, place the supplied tag inside the `<head>` of `app/index.html`, build and deploy, then verify ownership. Use URL Inspection to request indexing of the homepage and guide pages. Google may take days or weeks to index them.
