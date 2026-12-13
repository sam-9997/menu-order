# Sodium by Pearl Heights — Static Menu

A lightweight, customer-facing menu website with a customer-side order selection screen. Guests can add dishes, adjust quantities, review the subtotal, and show the order screen to a waiter. It does not send orders to staff or process payments.

## Files
- `index.html` — page structure and restaurant contact details.
- `styles.css` — colours, layout, typography, responsive styles and print styles.
- `menu-data.js` — the menu content (categories, dish names, dietary tags and prices).
- `config.js` — tax settings (CGST/SGST or IGST), add-ons and dish choices.
- `script.js` — menu rendering, search, filters, the bottom-corner category menu, customisation popup and order summary.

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
Use `veg`, `non-veg`, or `other` for `type`. If one option differs from the dish, give that option its own `"type"`. Use multiple `options` for different sizes or variants. Set an empty label (`""`) when there is only one price.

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
Guests tap **Add** beside a dish. Dishes with sizes, choices or add-ons open a popup. Tapping **+** again offers **Repeat last** or **Add new**. **View order** shows each variation separately, with subtotal, tax and total. Nothing is sent automatically; the guest shows the screen to the waiter or copies the order and sends it. The order is kept if the page is refreshed, and cleared when the tab is closed.

## Ordering from home
The order screen has **Copy order**, so a guest can paste the order into a message to your staff.

## Hotel details, sold out and tags
- Fill in `HOTEL_INFO` in `config.js` to show the footer and the **Call** button.
- In `menu-data.js`, add `"soldOut": true` or `"tag": "Bestseller"` to a dish.

## Tax, add-ons and choices
Edit `config.js`:
- `TAX_CONFIG` — switch tax on/off, choose `"CGST_SGST"` or `"IGST"`, set the rates, rounding and GSTIN.
- `ADDON_RULES` — which add-ons appear for which dishes. Prices come from `menu-data.js`.
- `DISH_CHOICES` — free "pick one" choices, keyed by exact dish name. If you rename a dish, rename it here too.

## Before publishing
- Verify every menu price and spelling against the latest approved restaurant menu.
- Confirm whether prices are inclusive of applicable taxes and whether any service charge or other conditions should be stated.
- Add a real restaurant logo and approved food photography if available; the current header uses a simple text-based brand treatment.
- Test on a phone and desktop, and check the popup and order totals.
- Host the folder as a static site (for example, GitHub Pages, Netlify, or your existing web host). No server/database is required.
