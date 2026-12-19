# Wedding Invitation Maker

A Vite + React app for designing a wedding invitation with a live preview.

## Run it

    npm install
    npm run dev        # http://localhost:5173

## Build

    npm run build      # outputs to dist/
    npm run preview

## Structure

    src/
      App.jsx              page layout
      data.js              themes, fonts, defaults, date formatting
      hooks.js             useLocalState (draft saved in localStorage)
      styles.css
      components/
        Form.jsx           input fields, theme and font pickers
        Card.jsx           the invitation preview

Add a theme by adding an entry to `THEMES` in `src/data.js`.
Use the Print / Save as PDF button to export the card.
