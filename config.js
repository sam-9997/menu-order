/* SETTINGS: tax and dish customisation. Edit this file, save and refresh. */

const TAX_CONFIG = {
  enabled: true,        // false = no tax lines in the order screen
  type: "CGST_SGST",    // "CGST_SGST" (normal dine-in) or "IGST"
  cgst: 2.5,            // percentages
  sgst: 2.5,
  igst: 5,
  roundOff: true,       // round the grand total to the nearest rupee
  gstin: ""             // your GSTIN; shown on the order screen when filled in
};

/* Hotel details for the footer and the "Call us" button. Empty entries are not shown. */
const HOTEL_INFO = {
  phone: "",   // e.g. "+91 XXXXX XXXXX"
  address: "",
  hours: "",   // e.g. "11 AM - 11 PM"
  fssai: ""    // FSSAI licence number
};

/* Add-ons offered in the popup.
   Each add-on points to a dish in menu-data.js, so its price is maintained in one place.
   "match" is tested against the category name and/or the dish name. */
const ADDON_RULES = [
  { match: { category: /^(Pizza|Pasta)$/ }, addons: [{ dish: "Extra Cheese" }] },
  { match: { category: /^(Burgers|Sandwiches)$/ }, addons: [{ dish: "Extra Cheese" }, { dish: "French Fries" }] },
  { match: { name: /Biryani|Pulao|Khichidi/ }, addons: [
    { dish: "Raita", option: "Plain" },
    { dish: "Raita", option: "Mix Veg" },
    { dish: "Raita", option: "Boondi" },
    { dish: "Raita", option: "Pineapple" },
    { dish: "Papad (Roasted/Fry)" },
    { dish: "Masala Papad (Roasted/Fry)" }
  ] }
];

/* Required "pick one" choices that do not change the price. Key = exact dish name. */
const DISH_CHOICES = {
  "Cream of Soup (Mushroom/Corn)": ["Mushroom", "Corn"],
  "Non-Veg Classic Soup (Chicken/Prawn/Mutton)": ["Chicken", "Prawn", "Mutton"],
  "Mushroom / Corn / Baby Corn / Paneer Salt N Pepper": ["Mushroom", "Corn", "Baby Corn", "Paneer"],
  "Veg / Paneer Hyderabadi": ["Veg", "Paneer"],
  "Spaghetti Pasta (White/Red/Mix)": ["White sauce", "Red sauce", "Mix sauce"],
  "Papad (Roasted/Fry)": ["Roasted", "Fry"],
  "Masala Papad (Roasted/Fry)": ["Roasted", "Fry"],
  "Fruit Mocktail (Mix Fruit/Pineapple/Litchi/Watermelon/Strawberry/Mango/Sour Lime/Blueberry/Cranberry)":
    ["Mix Fruit", "Pineapple", "Litchi", "Watermelon", "Strawberry", "Mango", "Sour Lime", "Blueberry", "Cranberry"],
  "Old-Fashioned Mojito (Fresh Mint/Green Mint/Green Apple)": ["Fresh Mint", "Green Mint", "Green Apple"],
  "Mint Ice Tea / Peach Ice Tea": ["Mint", "Peach"],
  "Mushroom / Gobi Manchurian": ["Mushroom", "Gobi"],
  "Garlic Dumplings / Momos (Veg/Non-Veg)": ["Veg", "Non-Veg"]
};
