# Sodium by Pearl Heights — Static Menu

A lightweight, customer-facing menu website with a customer-side order selection screen. Guests can add dishes, adjust quantities, review the subtotal, and show the order screen to a waiter. It does not send orders to staff or process payments.

## Files
- `index.html` — page structure and restaurant contact details.
- `styles.css` — colours, layout, typography, responsive styles and print styles.
- `menu-data.js` — the menu content (categories, dish names, dietary tags and prices).
- `script.js` — menu rendering, search, vegetarian filter, category navigation and customer-side order summary.

## Preview
Open `index.html` in a modern browser. For local development, you can also run a simple static server from this folder:
`python -m http.server 8000`
Then visit `http://localhost:8000`.

## Updating the menu
1. Open `menu-data.js` in any text editor.
2. Find the category and dish you want to change.
3. Edit the `name`, `type`, or `options` values.
4. Save and refresh the page.

Example item:
```js
{
  "name": "Paneer Tikka",
  "type": "veg",
  "options": [
    { "price": 290, "label": "" },
    { "price": 320, "label": "Large" }
  ]
}
```
Use `veg`, `non-veg`, or `other` for `type`. Use multiple `options` for different sizes or variants. Set an empty label (`""`) when there is only one price.

To add a category, copy a category object in the array:
```js
{
  "name": "New Category",
  "items": [
    { "name": "New Dish", "type": "veg", "options": [{ "price": 150, "label": "" }] }
  ]
}
```

## Customer order flow
Guests tap **Add** beside a dish or price variant, open **View order**, adjust quantities, and show the order screen to a waiter. The screen displays a subtotal and states that taxes are not included. It does not notify staff automatically; the guest must show the screen to the waiter.

## Before publishing
- Verify every menu price and spelling against the latest approved restaurant menu.
- Confirm whether prices are inclusive of applicable taxes and whether any service charge or other conditions should be stated.
- Add a real restaurant logo and approved food photography if available; the current header uses a simple text-based brand treatment.
- Test on a phone and desktop, and check all phone/email links.
- Host the folder as a static site (for example, GitHub Pages, Netlify, or your existing web host). No server/database is required.
