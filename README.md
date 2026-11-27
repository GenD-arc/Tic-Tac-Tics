# Tic-Tac-Tics: Ember vs Frost

Tic-tac-toe with a twist. Ember and Frost race to line up three in a row. Lining up three fully charges your skill, and your character casts it on the other one: **Inferno Burst** or **Glacier Spike**. Knock your rival's HP down to 0 to win the match.

Built with **React** and **Next.js** (App Router). There's no backend and nothing to configure, so it deploys to Vercel as a static site.

---

## Deploy it yourself (step by step)

### What you need
- A free **GitHub** account: https://github.com
- A free **Vercel** account (sign up with your GitHub account): https://vercel.com
- Optional, only if you want to run it on your own computer first: **Node.js 20.9 or newer** from https://nodejs.org

### Step 1: Unzip the project
Unzip `tic-tac-tics.zip`. You'll get a folder called `tic-tac-tics` with these files inside:

```
tic-tac-tics/
├── app/
├── components/
├── hooks/
├── lib/
├── .gitignore
├── jsconfig.json
├── next.config.mjs
├── package.json
├── package-lock.json
└── README.md
```

> `.gitignore` starts with a dot, so some computers hide it. That's fine, it's still there.

### Step 2: Create an empty GitHub repository
1. Go to https://github.com/new
2. **Repository name:** `tic-tac-tics` (or any name you like)
3. Choose **Public** or **Private**. Both work with Vercel.
4. **Don't** tick "Add a README", ".gitignore" or "license". The project already has these.
5. Click **Create repository**.

### Step 3: Put the project in the repository
Pick **one** of these two options.

**Option A: Upload in the browser (no tools needed)**
1. On your new, empty repository page, click the link **"uploading an existing file"**.
2. Open the unzipped `tic-tac-tics` folder on your computer.
3. Select **everything inside it** (not the folder itself) and drag it onto the GitHub page. Folders like `app` and `components` upload with their contents.
4. Wait until every file finishes uploading, then click **Commit changes**.
5. Check that `package.json` sits at the top level of the repository, not inside another folder.

**Option B: Use Git on the command line**
Open a terminal inside the unzipped `tic-tac-tics` folder and run these lines. Replace `YOUR-USERNAME` with your GitHub username.

```bash
git init
git add .
git commit -m "Tic-Tac-Tics: first version"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/tic-tac-tics.git
git push -u origin main
```

### Step 4: Deploy on Vercel
1. Go to https://vercel.com/new and sign in with GitHub.
2. Find your `tic-tac-tics` repository in the list and click **Import**. If it isn't listed, use the option to adjust GitHub app permissions and give Vercel access to that repository.
3. Vercel detects **Next.js** automatically. Leave every setting as it is: no environment variables, no build command changes.
4. Click **Deploy**.
5. After about a minute you get a live link like `https://tic-tac-tics-yourname.vercel.app`. That's your live site.

### Step 5: Check it works
On the live site, make sure:
1. Two players take turns placing Ember and Frost on the 3×3 board.
2. The game shows who won the round (and the match), or that it's a draw.
3. **New match** starts over.

### Making changes later
Edit the files, then commit them to the same GitHub repository (upload again in the browser, or `git add . && git commit -m "..." && git push`). Vercel redeploys automatically after every commit to `main`.

---

## Run it on your computer (optional)

```bash
npm install
npm run dev
```

Then open http://localhost:3000.

To test the production version locally:

```bash
npm run build
npm start
```

---

## Tune the game

All the battle rules live in **`lib/config.js`**:

| Setting | Default | What it does |
|---|---|---|
| `maxHp` | 100 | Starting HP for each character |
| `damageLine` | 20 | Damage for a row or column |
| `damageDiagonal` | 30 | Damage for a diagonal |
| `streakMultiplier` | 1.25 | Extra damage for each win in a row |
| `woundedHp` | 60 | At or below this, characters look wounded |
| `lowHp` | 25 | At or below this, characters look critical and the low-HP warning shows |

The "How to play" guide (the **?** button) reads these values, so it always matches your settings.

Colors live at the top of **`app/globals.css`** as variables (`--ember-hot`, `--frost-hot`, `--bg` and so on), with separate light and dark mode values.

---

## Project structure

| Path | What's inside |
|---|---|
| `app/layout.jsx` | Page title, fonts and global styles |
| `app/page.jsx` | Loads the game |
| `app/globals.css` | All styling and animations |
| `app/icon.svg` | Browser tab icon |
| `components/Game.jsx` | Game flow: turns, coin flip, damage, streaks, rounds |
| `components/Board.jsx` | The 3×3 board, placement effects and winning beam |
| `components/Fighter.jsx` | Each character on the arena with charge meter and damage preview |
| `components/Hud.jsx` | HP bars, streak badges and round counter |
| `components/CastCinematic.jsx` | Inferno Burst and Glacier Spike animations |
| `components/VictoryScreen.jsx` | Match winner screen |
| `components/HowToPlay.jsx` | The **?** rules guide and the logo |
| `components/Character.jsx` | Ember and Frost artwork with their moods and HP looks |
| `components/Ambient.jsx` | Background glow, embers, snow and danger edges |
| `components/RoundHistory.jsx` | Round result chips |
| `lib/config.js` | Game rules (edit these) |
| `lib/game.js` | Damage math, charge meter and win checks |
| `hooks/` | Small helpers for timers, number counting and reduced motion |

Fonts (Rubik and Black Ops One) are bundled through npm packages, so the site makes no external font requests.

---

## Troubleshooting

- **Vercel build fails with a Node.js version error:** In Vercel, open your project's **Settings**, find the **Node.js Version** setting and choose **20.x or newer**, then redeploy.
- **"Couldn't find any `pages` or `app` directory":** The files are nested one folder too deep. In GitHub, `package.json` must be at the top level of the repository. Re-upload the *contents* of the `tic-tac-tics` folder, not the folder itself.
- **The page loads but looks unstyled:** Make sure `app/globals.css` was uploaded.
