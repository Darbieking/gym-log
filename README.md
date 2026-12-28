# Gym log

A simple workout tracker for your phone. Log weight and reps, see what you did last time, and time your rest.

Each person's log stays in their own browser. Nothing is sent anywhere.

## Files

- `index.html`: the whole app. The starting exercises are near the top of the script.
- `sw.js`: lets the app open without signal.
- `manifest.json` and the two icons: let you add it to your home screen.

## Change the app

Edit `index.html` and commit. The site updates by itself. Open the app twice to see the change.
Don't change the `KEY` value (`gymlog1`), because that is where people's saved logs are.
