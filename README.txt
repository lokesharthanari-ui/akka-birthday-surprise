# Happy Birthday Akka — Lokii & Charmito

## Files
- `index.html` — all birthday screens
- `style.css` — blue theme and responsive layout
- `script.js` — interactions, music and animations
- `assets/akka-birthday-song.mp3` — your uploaded song, renamed for the project

## Run on your laptop
1. Extract the ZIP.
2. Open the `akka-birthday-surprise` folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.
4. Enter `0812` to unlock.
5. Click YES, then `Let's Begin!` to start the music and balloon game.

## Open on a mobile phone
For testing on the same Wi-Fi:
1. Start Live Server in VS Code.
2. Find your laptop's local IPv4 address using `ipconfig` on Windows.
3. In your phone browser, visit `http://LAPTOP-IP:5500` (use the port shown by Live Server).
4. Keep the laptop and phone on the same Wi-Fi and keep Live Server running.

For sharing anywhere:
1. Upload the extracted project files to a GitHub repository.
2. Enable GitHub Pages in Settings → Pages → Deploy from a branch → `main` → `/ (root)`.
3. Share the published HTTPS link with Akka.

## Important
- The birthday music starts after Akka clicks `Let's Begin!` because mobile browsers block autoplay before a user gesture.
- The music play/pause button stays available on every screen.
- The passcode is a fun front-end lock, not secure authentication. Do not put private information in a public website.
- Keep the `assets` folder alongside `index.html`; the audio path depends on it.
