# Brew & Bite — Modern Café & Kitchen (Lahore)

A warm, responsive multi-page restaurant and café website built with **React (Vite)**, **Tailwind CSS**, **React Router (`HashRouter`)**, and **Framer Motion** for **Brew & Bite** on MM Alam Road, Gulberg III, Lahore.

## Features

- **Multi-Page Navigation (`HashRouter`)**
  - **Home:** Editorial hero, featured dishes, café story, Lahore customer reviews, embedded Google Map, and live opening hours.
  - **Menu:** Category filters (`All`, `Breakfast`, `Burgers`, `Pasta`, `Drinks`, `Desserts`), real-time search, PKR pricing, and `Veg` / `Spicy` dietary badges.
  - **Book a Table:** Reservation form with name, phone, date, time, and guest count validation plus an instant confirmation summary.
  - **Contact:** Café address, phone, Instagram, opening hours, embedded Google Map, and inquiry form.
- **WhatsApp Order Cart**
  - Add dishes from Home or Menu into a persistent slide-over order drawer (`localStorage`).
  - Adjust quantities, remove items, view PKR total, and click **"Send order on WhatsApp"** to open a pre-formatted WhatsApp message with every item and total.
- **Live Open / Closed Indicator**
  - Dynamically checks the current local time against Brew & Bite's daily schedule (including late-night weekend hours) and displays **Open now** or **Closed** in the navbar, footer, and hours card.
- **Smooth Scroll Animations**
  - Powered by **Framer Motion** (`whileInView` reveal transitions) and a responsive mobile menu drawer.

## Tech Stack

- **Framework:** React 19 + Vite 6
- **Routing:** React Router v7 (`HashRouter` for GitHub Pages)
- **Styling:** Tailwind CSS v4 (`@tailwindcss/vite`)
- **Animations:** Framer Motion
- **Icons:** Lucide React
- **Deployment:** GitHub Pages (`gh-pages` & GitHub Actions)

## Screenshots

> Add screenshots of your deployed site to `docs/screenshots/` and reference them below:

| Home Page | Menu & WhatsApp Cart | Book a Table |
| --- | --- | --- |
| ![Home Page](docs/screenshots/home.png) | ![Menu Page](docs/screenshots/menu.png) | ![Book a Table](docs/screenshots/book-table.png) |

## Setup & Local Development

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the development server**
   ```bash
   npm run dev
   ```
   Open the local URL printed in your terminal (typically `http://localhost:5173`).

3. **Build for production**
   ```bash
   npm run build
   ```

## Deploying to GitHub Pages

This project uses `HashRouter` and `base: './'` in `vite.config.js` so all routes work seamlessly on GitHub Pages.

- **GitHub Actions:** Push to `main`, then enable **Settings → Pages → Source: GitHub Actions**.
- **Manual CLI:** Update `"homepage"` in `package.json` and run `npm run deploy`.

## Project Structure

```text
brew-and-bite/
├── .github/workflows/deploy.yml
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── components/
    │   ├── DishCard.jsx
    │   ├── Footer.jsx
    │   ├── Navbar.jsx
    │   ├── OpeningHoursCard.jsx
    │   ├── OrderCartDrawer.jsx
    │   └── Reveal.jsx
    ├── context/
    │   └── OrderContext.jsx
    ├── data/
    │   └── menuData.js
    ├── pages/
    │   ├── BookTablePage.jsx
    │   ├── ContactPage.jsx
    │   ├── HomePage.jsx
    │   └── MenuPage.jsx
    ├── App.jsx
    ├── index.css
    └── main.jsx
```
