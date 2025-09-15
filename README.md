# Face Recognition Attendance System (Modularized)

## Setup
1. Clone or download this repo.
2. Run `npm install` to install dependencies.
3. Run `npm run dev` to start Vite dev server.
4. Open the shown local URL in your browser.

## Project Structure
- `index.html` — Base markup, includes Tailwind + face-api CDN.
- `src/main.js` — Entry point, orchestrates Firebase + face-api + UI events.
- `src/firebase.js` — Firebase initialization, Firestore listeners, addFace/addAttendance.
- `src/faceService.js` — Model loading and detection helpers.
- `src/ui.js` — Toast, overlay, attendance log UI helpers.

## Notes
- Firebase config is embedded in `firebase.js`.
- Make sure your browser allows camera access.
