# BolFeedback

A mobile-first, voice-first feedback prototype for small Indian sellers. It runs entirely in the browser and stores feedback on the device.

## Run

```sh
docker compose up
```

Open <http://localhost:8080>. No API key, backend, or paid service is required. Chrome's Web Speech API is used for voice input when available; browser speech recognition generally requires internet and may not work on plain HTTP from another device. Typing always works. For Android, open the deployed HTTPS URL in Chrome.

## Notes

- Change the demo shop name in the header's shop field.
- Customer and Seller views are available from the top switch.
- The app files are bind-mounted into Nginx, so code edits are served after refreshing the browser; no image rebuild is needed.
- Records and seeded demo feedback are stored in localStorage, with an in-memory fallback.
- Speech input, speech output, and real microphone level visualization depend on browser permissions and support.
