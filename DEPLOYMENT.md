# How to Deploy SpeakRight Globally

Since this is a **Vite + React** application, it can be easily hosted on any static site hosting platform. Here are the three easiest ways to host it for free:

## Option 1: Vercel (Recommended)
Vercel is the creators of Next.js and provides excellent support for Vite apps.

1.  **Create a GitHub Repository**:
    *   Initialize git in your project: `git init`, `git add .`, `git commit -m "Initial commit"`.
    *   Create a new repo on GitHub and push your code.
2.  **Sign up for Vercel**: Go to [vercel.com](https://vercel.com) and sign up with GitHub.
3.  **Import Project**:
    *   Click "Add New..." -> "Project".
    *   Select your `voice-agent` repository.
    *   Vercel will automatically detect "Vite".
4.  **Deploy**: Click "Deploy". It will be live in seconds!

## Option 2: Netlify
Netlify is another popular option for static sites.

1.  **Drag & Drop (Simplest)**:
    *   Run `npm run build` in your terminal.
    *   This creates a `dist` folder in your project.
    *   Go to [app.netlify.com/drop](https://app.netlify.com/drop).
    *   Drag and drop the `dist` folder onto the page.
    *   Your site is live!

2.  **Git Integration**:
    *   Push your code to GitHub (like in Option 1).
    *   Log in to Netlify -> "Add new site" -> "Import from Git".
    *   Select your repo. Netlify will detect the build settings (`npm run build`, publish directory `dist`).
    *   Click "Deploy Site".

## Option 3: GitHub Pages
Good if you want to host it directly on your GitHub profile.

1.  **Install `gh-pages`**:
    *   Run `npm install gh-pages --save-dev`.
2.  **Update `package.json`**:
    *   Add a `homepage` field: `"homepage": "https://<your-username>.github.io/<repo-name>"`
    *   Add scripts:
        ```json
        "predeploy": "npm run build",
        "deploy": "gh-pages -d dist"
        ```
3.  **Deploy**:
    *   Run `npm run deploy`.
    *   Your site will be available at the URL you specified.

## Important Note for this App
Since this app uses the **Web Speech API** (TTS and STT), it **must be served over HTTPS** for the microphone to work on most devices. All the options above (Vercel, Netlify, GitHub Pages) provide HTTPS automatically for free.
