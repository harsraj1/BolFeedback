# BolFeedback

A mobile-first, voice-first feedback prototype for small Indian sellers. The app supports Hindi, English, and Hinglish, and runs entirely in the browser without a backend or API key.

## Features

- Voice and typed feedback
- Hindi, English, and Hinglish interface support
- Automatic language detection
- 1–5 star ratings
- Local feedback storage
- Seller dashboard with:
  - Feedback and response statistics
  - Language distribution
  - Theme and sentiment summaries
  - Theme, sentiment, language, and review filters
- Seeded demo feedback for exploring the dashboard

## Run with Docker

Docker is the recommended way to run the app:

```sh
docker compose up --build
```

Open <http://localhost:8080>.

The files are bind-mounted into Nginx, so changes to `index.html`, `styles.css`, or `app.js` appear after refreshing the browser. Rebuild the image only when the Docker configuration changes.

## Run locally

The app can also be served with any static web server. For example:

```sh
python -m http.server 8080
```

Then open <http://localhost:8080>.

## Browser notes

- Chrome or another browser with Web Speech API support provides the best voice experience.
- Speech recognition and speech synthesis require browser and microphone permissions.
- Voice recognition may need internet access and may not be available on plain HTTP from a remote device.
- Typing is always available as a fallback.
- Open the app over HTTPS for voice features on an Android or deployed device.

## Privacy and storage

Customer feedback is stored on the current device using `localStorage`. There is no server-side submission or external feedback service. If browser storage is unavailable, the app uses an in-memory fallback for the current session.

The demo shop name can be changed in the customer view. Customer and Seller views are available from the top switch.

## Project structure

```text
BolFeedback/
├── index.html        # Page structure
├── styles.css        # Responsive interface and themes
├── app.js            # Feedback flow, voice, analysis, and dashboard
├── Dockerfile        # Nginx image
├── docker-compose.yml
└── README.md
```

## Live repository

Source: <https://github.com/harsraj1/BolFeedback>
Live link : <https://bolfeedback.hraj92566.workers.dev>
