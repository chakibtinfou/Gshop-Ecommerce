# Gshop-Ecommerce

A lightweight gaming e-commerce catalog and cart prototype built with **HTML**, **CSS**, and **vanilla JavaScript**.

## Features
- Product catalog covering consoles, games, and controllers (prices in DH)
- Dynamic DOM rendering (`afficher`) with an empty-state message when no items match
- Client-side filtering by category (`tous`, `consoles`, `games`, `controllers`) and maximum price (`filtrer`)
- Shopping cart persistence via `localStorage` under the `panier` key, incrementing `quantity` for duplicate items (`addToCart`)
- Cart indicator update (`#pan`) on item addition

## Preview
![](./docs/Screenshot1.png)
![](./docs/Screenshot2.png)
![](./docs/Screenshot3.png)

## Project Structure
- Catalog data and rendering/filter/cart logic (from your JS script): `produits`, `afficher(liste)`, `filtrer()`, `addToCart(productId)`
- Local product images referenced directly by filename (e.g., `ps5.jpg`, `wolverine-PS5.webp`, `series.png`)

## Run Locally
1. Clone the repository.
2. Keep the HTML, JS, and image files in the same folder (or serve them with a local static server such as VS Code Live Server).
3. Open `index.html` in your browser.

## Notes & Next Improvements
- `addToCart` currently spreads the product object into `cart` (`{ ...product, quantity: 1 }`) and writes the full array to `localStorage`; storing `{ id, quantity }` is a clean follow-up if catalog prices/names change.
- Add a dedicated cart drawer/page to view line items, remove entries, and compute totals.