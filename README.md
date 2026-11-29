# velnix

Money, daily routine and study in one calm place. A static website: every person signs in and gets their own private data.

## How it works

- `index.html` is the whole app. `site.js` is the sign-in page and the connection to Firebase (Google sign-in, email and password, optional phone codes, Firestore for data).
- Each signed-in person's data lives under `users/<their id>/` and the rules in `firestore.rules` let only that person read or write it.
- `site-config.js` holds your Firebase settings. Until they are filled in, the site opens in "this device only" mode.

## Switch on sign-in (about 10 minutes, completely free)

Everything below works on Firebase's free Spark plan. No card is needed.

1. Go to https://console.firebase.google.com and create a project (Analytics is not needed).
2. **Build > Authentication > Get started > Sign-in method.** Switch on **Google** (pick a support email and save) and **Email/Password** (leave "Email link" off).
3. **Authentication > Settings > Authorized domains.** Add `shihankt41-ux.github.io` (your GitHub Pages address, without `https://` or any path).
4. **Build > Firestore Database > Create database.** Choose a location near you (for India, `asia-south1`), start in production mode.
5. **Firestore > Rules.** Replace everything with the contents of `firestore.rules` and press **Publish**.
6. **Project settings (gear icon) > General > Your apps > Web app (`</>`).** Register an app, then copy the `firebaseConfig` values.
7. Open `site-config.js` in this repository on GitHub, paste the four values (`apiKey`, `authDomain`, `projectId`, `appId`), and commit. The site updates in about a minute.

The values in `site-config.js` are public by design. Your data is protected by sign-in and the rules in step 5, not by hiding the keys.

## Phone number sign-in (optional, not free)

Firebase only sends text messages on its pay-as-you-go (Blaze) plan, billed per message, so a billing account is required. When you want it:

1. Upgrade the project to Blaze (set a budget alert while you are there).
2. **Authentication > Sign-in method > Phone > Enable.**
3. In `site-config.js` change `phone:false` to `phone:true` and commit.

You can try phone sign-in for free before that: in the Phone provider settings, add **phone numbers for testing** (a number and a fixed code).

## Limits on the free plan

- Google sign-in: free, up to 50,000 monthly users.
- Firestore free daily quota: 50,000 reads, 20,000 writes, 1 GiB stored. A change saves one or two small documents about a second after the person stops editing, so the daily writes cover roughly 10 changes a day from each of 1,000 people. Opening the app reads one document plus one per month of history. If you grow past that, the Blaze plan charges only for usage above the free amount.
