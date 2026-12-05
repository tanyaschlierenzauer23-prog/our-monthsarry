# Little Love Letter — Monthsary Website ♡

A responsive pink Pinterest-inspired monthsary website built with plain HTML, CSS, and JavaScript.

## Files
- `index.html` — page content and sections
- `style.css` — colors, layout, responsive design, animations
- `script.js` — relationship counter, music control, surprise button, personalization
- `assets/` — your photos and music

## Personalize it
1. Open `script.js` in a text editor (Notepad or VS Code).
2. Change:
   - `girlfriendName = "My Love"` to her name or nickname.
   - `relationshipStart = "2024-02-14T00:00:00"` to your actual start date and time.
   - `musicFile = "assets/our-song.mp3"` if you use a different music filename.
3. Open `index.html` and edit the text inside the `loveLetter` section to write your own letter.
4. Replace the photo files in `assets/` while keeping the same filenames:
   - `cover.jpg`
   - `memory-1.jpg`
   - `memory-2.jpg`
   - `memory-3.jpg`
5. Add an MP3 file named `our-song.mp3` inside `assets/`.
6. Double-click `index.html` to preview it in your browser.

## Publish it free with GitHub Pages
1. Create or sign in to a GitHub account.
2. Create a new **public** repository, for example `our-monthsary`.
3. Upload `index.html`, `style.css`, `script.js`, and the entire `assets` folder. Keep the folder structure unchanged.
4. In the repository, open **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select the `main` branch and `/ (root)`, then save.
7. Wait for GitHub Pages to publish. The website address will appear in the Pages section. Send that link to your girlfriend.

## Important notes
- The relationship counter uses the date and time in the visitor's device/browser timezone. Set the date carefully.
- Most browsers block autoplay. Your girlfriend can start the song by tapping **our song**.
- Use photos and music you have permission to share. Anyone with the published link may be able to view the page and its pictures.
- Google Fonts requires an internet connection; the site still works with fallback fonts if offline.
