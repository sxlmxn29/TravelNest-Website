# TravelNest

A simple travel discovery and planning website built with plain **HTML, CSS, and JavaScript** — perfect for a first-year web project.

## How to run

1. Unzip the folder.
2. Double-click `index.html` to open it in your web browser.
   (Or right-click → Open With → your browser.)
3. That's it! No installation, no servers, no build steps.

## Project structure

```
travelnest/
├── index.html             ← Home page
├── explore.html           ← Browse destinations with search + filter
├── budget-planner.html    ← Calculate trip costs
├── random-trip.html       ← Random destination picker + wishlist
├── travel-mood.html       ← Filter destinations by mood
├── feedback.html          ← Contact form + FAQ
├── css/
│   └── styles.css         ← All styling in one file
├── js/
│   ├── data.js            ← Destinations data + localStorage helpers
│   └── main.js            ← Header, footer, modal logic
└── README.md
```

## Features

- 12 travel destinations with photos, descriptions, attractions, and cost tables
- Search and filter by continent (Explore page)
- Budget calculator with a "within budget" progress bar
- Random destination picker with a wishlist
- Travel-mood filter (Adventure / Relaxation / Cultural / Nature)
- Feedback form with simple validation
- Newsletter subscription (saved in browser)
- Mobile-friendly responsive layout

## What I used

- **HTML** — semantic tags, forms, tables
- **CSS** — flexbox, grid, media queries, gradients, transitions
- **JavaScript** — DOM manipulation, event listeners, arrays, loops, `localStorage`, simple functions

All saved data (wishlist, trips, feedback) lives in your browser's `localStorage`, so nothing is sent to a server.
