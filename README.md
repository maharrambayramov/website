# Hexa: Product Website

**Live demo:** https://maharrambayramov.github.io/website/

A multi-section business website with a 3D coverflow slider, a card section and a page for adding airlines with a validated form.

**Tech:** React 18, React Router, Swiper, Ant Design, react-hook-form + yup.

The site first used the free `api.instantwebtools.net` airline API, which has shut down. Airlines are now kept in the browser's `localStorage` (see `src/api.js`), so anything you add stays in your own browser.

```bash
npm install
npm start        # development
npm run deploy   # publish to GitHub Pages
```
