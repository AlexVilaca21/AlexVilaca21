# Infinite Scroll Challenge

Front-end challenge: dynamic list with seamless infinite scroll.

## Vanilla HTML / CSS / JS

Open `index.html` in a browser.

- Fixed-height scrollable list (`#list`)
- Initial batch of 10 items
- More items append automatically near the bottom (Intersection Observer)
- Loading indicator while appending
- No extra libraries

## React (`App.js`)

Drop into a React app that matches the challenge starter.

- Loads 10 items per page
- Fetches from `https://frontend-test-api.vercel.app/api/v1/items`
- Falls back to JSONPlaceholder if that API is unavailable
- Infinite scroll via Intersection Observer (no “load more” button)
