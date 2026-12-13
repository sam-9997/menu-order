/* Menu rendering, category navigation, dietary filters and customer-side order summary.
   Edit menu-data.js to change categories, dishes and prices. */
(() => {
  "use strict";

  const nav = document.getElementById("category-nav");
  const categoryToggle = document.getElementById("category-menu-toggle");
  const content = document.getElementById("menu-content");
  const search = document.getElementById("menu-search");
  const emptyState = document.getElementById("empty-state");
  const orderScreen = document.getElementById("order-screen");
  const orderItems = document.getElementById("order-items");
  const orderSubtotal = document.getElementById("order-subtotal");
  const viewOrder = document.getElementById("view-order");
  const cartCount = document.getElementById("cart-count");
  const cart = new Map();
  const menuTools = document.querySelector(".menu-tools");
  const intro = document.querySelector(".intro");

  function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  function money(value) { return `₹${Number(value).toLocaleString("en-IN")}`; }
  function getCount() { return [...cart.values()].reduce((sum, item) => sum + item.quantity, 0); }

  function updateCartButton() {
    cartCount.textContent = String(getCount());
    viewOrder.hidden = getCount() === 0 || !orderScreen.hidden;
  }

  function changeQuantity(key, item, category, option, delta) {
    const existing = cart.get(key);
    if (existing) {
      existing.quantity += delta;
      if (existing.quantity <= 0) cart.delete(key);
    } else if (delta > 0) {
      cart.set(key, { key, name: item.name, category, label: option.label || "", price: Number(option.price), quantity: 1 });
    }
    syncMenuControls();
    updateCartButton();
    if (!orderScreen.hidden) renderOrder();
  }

  function buildMenuControls(key, item, category, option) {
    const controls = makeElement("div", "menu-quantity-controls");
    const current = cart.get(key)?.quantity || 0;
    if (!current) {
      const add = makeElement("button", "add-button", "+ Add");
      add.type = "button";
      add.setAttribute("aria-label", `Add ${item.name}`);
      add.addEventListener("click", () => changeQuantity(key, item, category, option, 1));
      controls.append(add);
    } else {
      const minus = makeElement("button", "menu-quantity-button", "−");
      minus.type = "button";
      minus.setAttribute("aria-label", `Remove one ${item.name}`);
      minus.addEventListener("click", () => changeQuantity(key, item, category, option, -1));
      const qty = makeElement("span", "menu-quantity-value", String(current));
      qty.setAttribute("aria-label", `Quantity ${current}`);
      const plus = makeElement("button", "menu-quantity-button", "+");
      plus.type = "button";
      plus.setAttribute("aria-label", `Add one ${item.name}`);
      plus.addEventListener("click", () => changeQuantity(key, item, category, option, 1));
      controls.append(minus, qty, plus);
    }
    return controls;
  }

  function renderMenu() {
    MENU_DATA.forEach((category, categoryIndex) => {
      const section = makeElement("section", "menu-section");
      section.id = `category-${categoryIndex}`;
      const heading = makeElement("h2", "section-heading");
      heading.append(makeElement("span", "", category.name));
      section.append(heading);

      category.items.forEach((item, itemIndex) => {
        const row = makeElement("article", "menu-item");
        row.dataset.name = `${item.name} ${category.name}`.toLocaleLowerCase();
        row.dataset.type = item.type;
        const nameWrap = makeElement("div", "item-name");
        nameWrap.append(makeElement("i", `diet-dot ${item.type}`, ""));
        nameWrap.append(makeElement("span", "dish-name", item.name));
        const prices = makeElement("div", "price-list");
        item.options.forEach((option, optionIndex) => {
          const key = `${categoryIndex}-${itemIndex}-${optionIndex}`;
          const price = makeElement("div", "price-option");
          const priceText = option.label ? `${option.label} · ${money(option.price)}` : money(option.price);
          price.append(makeElement("span", "price-label", priceText));
          price.append(buildMenuControls(key, item, category.name, option));
          prices.append(price);
        });
        row.append(nameWrap, prices);
        section.append(row);
      });
      content.append(section);

      const button = makeElement("button", "category-link", category.name);
      button.type = "button";
      button.dataset.target = section.id;
      button.addEventListener("click", () => {
        nav.hidden = true;
        categoryToggle.setAttribute("aria-expanded", "false");
        section.scrollIntoView({ behavior: "smooth", block: "start" });
      });
      nav.append(button);
    });
  }

  function applyFilters() {
    const term = search.value.trim().toLocaleLowerCase();
    const diet = document.querySelector('input[name="diet-filter"]:checked')?.value || "all";
    let visibleCount = 0;
    document.querySelectorAll(".menu-section").forEach((section) => {
      let hasVisible = false;
      section.querySelectorAll(".menu-item").forEach((item) => {
        const textMatch = !term || item.dataset.name.includes(term);
        const dietMatch = diet === "all" || item.dataset.type === diet;
        item.hidden = !(textMatch && dietMatch);
        if (!item.hidden) { hasVisible = true; visibleCount += 1; }
      });
      section.hidden = !hasVisible;
      const link = nav.querySelector(`[data-target="${section.id}"]`);
      if (link) link.hidden = !hasVisible;
    });
    emptyState.hidden = visibleCount > 0;
  }

  function syncMenuControls() {
    document.querySelectorAll(".menu-item").forEach((row) => {
      row.querySelectorAll(".price-option").forEach((price, optionIndex) => {
        const section = row.closest(".menu-section");
        const categoryIndex = Number(section.id.replace("category-", ""));
        const itemIndex = [...section.querySelectorAll(".menu-item")].indexOf(row);
        const key = `${categoryIndex}-${itemIndex}-${optionIndex}`;
        const item = MENU_DATA[categoryIndex].items[itemIndex];
        const option = item.options[optionIndex];
        const controls = buildMenuControls(key, item, MENU_DATA[categoryIndex].name, option);
        price.querySelector(".menu-quantity-controls")?.replaceWith(controls);
        if (!price.querySelector(".menu-quantity-controls")) price.append(controls);
      });
    });
  }

  function renderOrder() {
    orderItems.replaceChildren();
    let subtotal = 0;
    if (!cart.size) orderItems.append(makeElement("p", "empty-order", "Your order is empty. Go back to the menu to add dishes."));
    cart.forEach((item, key) => {
      subtotal += item.price * item.quantity;
      const row = makeElement("div", "order-line");
      const details = makeElement("div", "order-line-details");
      details.append(makeElement("strong", "order-dish", item.name));
      details.append(makeElement("span", "order-variant", [item.category, item.label].filter(Boolean).join(" · ")));
      details.append(makeElement("span", "order-price", `${money(item.price)} each`));
      const controls = makeElement("div", "quantity-controls");
      const minus = makeElement("button", "quantity-button", "−");
      minus.type = "button";
      minus.setAttribute("aria-label", `Remove one ${item.name}`);
      minus.addEventListener("click", () => changeQuantity(key, null, null, null, -1));
      const quantity = makeElement("span", "quantity-value", String(item.quantity));
      const plus = makeElement("button", "quantity-button", "+");
      plus.type = "button";
      plus.setAttribute("aria-label", `Add one ${item.name}`);
      plus.addEventListener("click", () => changeQuantity(key, null, null, null, 1));
      controls.append(minus, quantity, plus);
      row.append(details, controls, makeElement("strong", "line-total", money(item.price * item.quantity)));
      orderItems.append(row);
    });
    orderSubtotal.textContent = money(subtotal);
  }

  function showOrder() {
    renderOrder();
    intro.hidden = true;
    menuTools.hidden = true;
    nav.hidden = true;
    categoryToggle.hidden = true;
    content.hidden = true;
    emptyState.hidden = true;
    orderScreen.hidden = false;
    viewOrder.hidden = true;
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showMenu() {
    orderScreen.hidden = true;
    intro.hidden = false;
    menuTools.hidden = false;
    categoryToggle.hidden = false;
    content.hidden = false;
    nav.hidden = true;
    categoryToggle.setAttribute("aria-expanded", "false");
    applyFilters();
    syncMenuControls();
    updateCartButton();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  categoryToggle.addEventListener("click", () => {
    const opening = nav.hidden;
    nav.hidden = !opening;
    categoryToggle.setAttribute("aria-expanded", String(opening));
  });

  renderMenu();
  search.addEventListener("input", applyFilters);
  document.querySelectorAll('input[name="diet-filter"]').forEach((radio) => radio.addEventListener("change", applyFilters));
  viewOrder.addEventListener("click", showOrder);
  document.getElementById("back-to-menu").addEventListener("click", showMenu);
  document.getElementById("show-menu-again").addEventListener("click", showMenu);
  applyFilters();
  updateCartButton();

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        nav.querySelectorAll("button").forEach((button) => button.classList.toggle("active", button.dataset.target === entry.target.id));
      });
    }, { rootMargin: "-150px 0px -65% 0px" });
    document.querySelectorAll(".menu-section").forEach((section) => observer.observe(section));
  }
})();
