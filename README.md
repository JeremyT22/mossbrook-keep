# Mossbrook Keep

A tower defence game that runs in the browser. It plays on Windows and Mac computers, Android tablets and phones, and iPhone and iPad. Once installed from its web address it opens from its own icon, full screen, and works without internet.

## What's in this folder

| File | What it does |
|---|---|
| `index.html` | The whole game |
| `manifest.webmanifest` | Tells phones, tablets and computers how to install it as an app |
| `sw.js` | Saves a copy on the device so the game works offline |
| `icons/` | The app icons |

## Put it online with GitHub Pages (free)

1. Sign in to GitHub and create a new repository, for example `mossbrook-keep`. Make it **Public**. GitHub Pages is free for public repositories; private ones need a paid GitHub plan.
2. On the new repository's page, click **uploading an existing file**. Drag in everything from this folder, including the `icons` folder, then click **Commit changes**.
3. Go to **Settings**, then **Pages**. Under "Build and deployment", set Source to **Deploy from a branch**, pick the `main` branch and the `/ (root)` folder, and click **Save**.
4. Wait a minute or two and refresh the Pages screen. It shows your game's address, which will look like `https://YOUR-USERNAME.github.io/mossbrook-keep/`.

GitHub's own guide, if anything on screen looks different: https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site

## Install it on each device

- **Android (Chrome):** open the address, tap the ⋮ menu, then **Install app** (on some phones it says **Add to Home screen**).
- **iPhone and iPad (Safari):** open the address, tap the **Share** button, then **Add to Home Screen**.
- **Windows or Mac (Chrome or Edge):** open the address and click the install icon at the right-hand end of the address bar.

Play the game once while online after installing, so the offline copy is saved.

## Saved progress

Each device keeps its own progress (unlocked levels and stars), and it isn't shared between devices. On iPhone and iPad, always play from the Home Screen icon: Safari can clear saved data for websites that haven't been visited for a while, but installed apps are kept.

## Updating the game

1. Upload the new `index.html` to the repository, replacing the old one.
2. Open `sw.js` on GitHub, click the pencil icon, change `mossbrook-v1` to `mossbrook-v2` (then `v3` next time, and so on) and commit.

Installed copies pick up the new version the next time they're opened with an internet connection. Occasionally it takes a second launch.

## Good to know

- Phones need to be turned sideways to play.
- On iPhone, the game's sound follows the silent switch.
- Opening `index.html` straight from your computer works for a quick try, but installing and offline play only work from the GitHub Pages address.
