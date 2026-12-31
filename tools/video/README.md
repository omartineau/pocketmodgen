# Demo video

The clip in the welcome dialog (`src/assets/pocketmod.mp4`) is drawn by code: `scene.js` folds a real sheet of the tool in 3D, `render.mjs` takes the pictures and encodes them.

```bash
npm install
npx playwright install chromium
npm run render                 # the whole video, about 30 seconds of work
node render.mjs 3 9.5 16       # only these moments, as PNG files, to adjust the scene
```

The pages on the paper come from the published site. Use `SITE=http://localhost:5173/` to take them from your own version, and `OUT=/some/folder` to write elsewhere.
