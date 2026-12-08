# Vertical Image Accordion UI Upgrade

A responsive HTML/CSS/JavaScript recreation of the supplied 13.73-second video.

## UI recreated from the source video
- Heading: **VERTICAL IMAGE ACCORDION UI UPGRADE**
- Basic Vertical Image Accordion
- Premium Vertical Image Accordion
- Five destinations: Mountain Adventure, City Life, Beach Vibes, Forest Trek, Sunset Views
- Landscape images expand horizontally when selected.
- Basic variant uses compact cards and minimal captions.
- Premium variant uses larger cards, descriptive copy, and an Explore Journey pill.
- Source imagery in `assets/` was cropped from the supplied video frames.

## Functionality
- Each accordion works independently.
- Click a card to expand it and collapse the other cards.
- Keyboard navigation with arrow keys, Home and End.
- Active state is reflected with `aria-expanded`.
- Responsive desktop and mobile sizing.
- Smooth flex expansion and image zoom transitions.

## Run locally
No npm install or build step required:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Project structure
```text
vertical-image-accordion-ui-upgrade/
├── index.html
├── css/
│   └── styles.css
├── js/
│   └── app.js
├── assets/
│   ├── mountain.jpg
│   ├── city.jpg
│   ├── beach.jpg
│   ├── forest.jpg
│   └── sunset.jpg
└── README.md
```

## Source fidelity
The video visibly shows the five destination labels and both accordion variants. The small code panels cannot be transcribed character-for-character at the available resolution. This is a complete runnable reconstruction of the visible layout and behavior, not a byte-for-byte copy of the creator's original source.
