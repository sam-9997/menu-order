/* Menu rendering, category navigation, dietary filters, dish customisation and order summary.
   Edit menu-data.js for dishes and prices, config.js for tax and add-ons. */
(() => {
  "use strict";

  const nav = document.getElementById("category-nav");
  const categoryToggle = document.getElementById("category-menu-toggle");
  const content = document.getElementById("menu-content");
  const search = document.getElementById("menu-search");
  const emptyState = document.getElementById("empty-state");
  const orderScreen = document.getElementById("order-screen");
  const orderItems = document.getElementById("order-items");
  const orderTotals = document.getElementById("order-totals");
  const sheet = document.getElementById("sheet");
  const quickBar = document.getElementById("quick-bar");
  const currentCategory = document.getElementById("current-category");
  const backdrop = document.getElementById("category-backdrop");
  const toggleLabel = document.getElementById("category-toggle-label");
  const viewOrder = document.getElementById("view-order");
  const cartCount = document.getElementById("cart-count");
  const cart = new Map();
  const lastAdded = new Map();
  let shownCount = 0;
  const slots = [];
  const menuTools = document.querySelector(".menu-tools");
  const intro = document.querySelector(".intro");

  function makeElement(tag, className, text) {
    const element = document.createElement(tag);
    if (className) element.className = className;
    if (text !== undefined) element.textContent = text;
    return element;
  }

  // Lets long names such as "Mushroom/Broccoli/Corn" wrap after each slash.
  function wrappable(text) { return text.replace(/\//g, "/\u200B"); }
  // Hides a bracketed list of choices, e.g. "(Roasted/Fry)", because the popup offers them.
  // Brackets without "/", such as "(2 pcs)" or "(Veg)", stay.
  function displayName(item) { return item.name.replace(/\s*\([^)]*\/[^)]*\)/, ""); }
  function money(value) {
    const n = Number(value);
    const digits = Number.isInteger(n) ? 0 : 2;
    return `₹${n.toLocaleString("en-IN", { minimumFractionDigits: digits, maximumFractionDigits: 2 })}`;
  }
  function getCount() { return [...cart.values()].reduce((sum, line) => sum + line.quantity, 0); }
  function dishLines(dish) { return [...cart.values()].filter((line) => line.dish === dish); }
  function selectedDiet() { return document.querySelector('input[name="diet-filter"]:checked')?.value || "all"; }
  /* In a dish sold both ways, only the options matching the Veg / Non-Veg filter can be picked. */
  function optionKind(item, option) { return option.type || (item.types ? "" : item.type); }
  function choiceKind(text) { return /non[- ]?veg/i.test(text) ? "non-veg" : /^veg$/i.test(text) ? "veg" : ""; }
  function blockedByDiet(kind) {
    const diet = selectedDiet();
    return diet !== "all" && (kind === "veg" || kind === "non-veg") && kind !== diet;
  }
  function priceText(item) {
    const allowed = item.options.filter((o) => !blockedByDiet(optionKind(item, o)));
    const list = (allowed.length ? allowed : item.options).map((o) => Number(o.price));
    return new Set(list).size > 1 ? `From ${money(Math.min(...list))}` : money(list[0]);
  }
  function dietTypes(item) { return item.types || [...new Set(item.options.map((o) => o.type || item.type))]; }

  function findAddon(ref) {
    for (const category of MENU_DATA) {
      const item = category.items.find((entry) => entry.name === ref.dish && !entry.soldOut);
      if (!item) continue;
      const option = ref.option ? item.options.find((o) => o.label === ref.option) : item.options[0];
      if (option) return { name: ref.option ? `${item.name} (${ref.option})` : item.name, price: Number(option.price) };
    }
    console.warn("Add-on not found in menu-data.js:", ref);
    return null;
  }

  function buildDish(item, category, id) {
    const rule = ADDON_RULES.find(({ match }) =>
      (!match.category || match.category.test(category)) && (!match.name || match.name.test(item.name)));
    const addons = rule ? rule.addons.map(findAddon).filter(Boolean) : [];
    const choices = DISH_CHOICES[item.name] || [];
    return { id, item, category, addons, choices, customisable: item.options.length > 1 || addons.length > 0 || choices.length > 0 };
  }

  function updateCartButton() {
    viewOrder.hidden = getCount() === 0 || !orderScreen.hidden;
    if (getCount() > shownCount && !viewOrder.hidden) {
      viewOrder.classList.remove("bump");
      void viewOrder.offsetWidth; // restarts the animation
      viewOrder.classList.add("bump");
    }
    shownCount = getCount();
    cartCount.textContent = `${getCount()} ${getCount() === 1 ? "item" : "items"} added`;
    viewOrder.hidden = getCount() === 0 || !orderScreen.hidden;
    // Leaves room under the last dish so the floating button never covers it.
    document.body.classList.toggle("has-order-button", !viewOrder.hidden);
  }

  function refresh() {
    syncMenuControls();
    updateCartButton();
    if (!orderScreen.hidden) renderOrder();
    saveCart();
  }

  /* The order survives a page refresh in the same browser tab. */
  const STORAGE_KEY = "sodium-order";
  function saveCart() {
    const lines = [...cart.values()].map(({ dish, selection, label, quantity }) =>
      ({ category: dish.category, name: dish.item.name, label, selection, quantity }));
    try { sessionStorage.setItem(STORAGE_KEY, JSON.stringify(lines)); } catch { /* storage blocked */ }
  }
  function restoreCart() {
    try {
      JSON.parse(sessionStorage.getItem(STORAGE_KEY) || "[]").forEach((saved) => {
        const dish = slots.map((s) => s.dish).find((d) => d.category === saved.category && d.item.name === saved.name);
        const option = dish?.item.options[saved.selection.optionIndex];
        // Skip anything that has since changed in the menu.
        if (!option || dish.item.soldOut || (option.label || "") !== saved.label) return;
        if (!saved.selection.addonNames.every((n) => dish.addons.some((a) => a.name === n))) return;
        addLine(dish, saved.selection, saved.quantity);
      });
    } catch { /* nothing usable saved */ }
  }

  /* Identical selections share one cart line; any difference creates a new line. */
  function addLine(dish, selection, quantity) {
    const { optionIndex, choice, addonNames } = selection;
    const key = JSON.stringify([dish.id, optionIndex, choice, addonNames]);
    const option = dish.item.options[optionIndex];
    const addonTotal = dish.addons.filter((a) => addonNames.includes(a.name)).reduce((sum, a) => sum + a.price, 0);
    const line = cart.get(key) || { key, dish, selection, label: option.label || "", price: Number(option.price) + addonTotal, quantity: 0 };
    line.quantity += quantity;
    cart.set(key, line);
    lastAdded.set(dish.id, key);
    refresh();
  }

  function changeQuantity(key, delta) {
    const line = cart.get(key);
    if (!line) return;
    line.quantity += delta;
    if (line.quantity <= 0) cart.delete(key);
    refresh();
  }

  function lineDescription(line) {
    const { choice, addonNames } = line.selection;
    return [line.label, choice, ...addonNames.map((n) => `+ ${n}`)].filter(Boolean).join(" · ");
  }

  function stepper(quantity, name, onMinus, onPlus) {
    const controls = makeElement("div", "menu-quantity-controls");
    const minus = makeElement("button", "menu-quantity-button", "−");
    minus.type = "button";
    minus.setAttribute("aria-label", `Remove one ${name}`);
    minus.addEventListener("click", onMinus);
    const qty = makeElement("span", "menu-quantity-value", String(quantity));
    const plus = makeElement("button", "menu-quantity-button", "+");
    plus.type = "button";
    plus.setAttribute("aria-label", `Add one ${name}`);
    plus.addEventListener("click", onPlus);
    controls.append(minus, qty, plus);
    return controls;
  }

  const PLAIN = { optionIndex: 0, choice: "", addonNames: [] };

  function buildMenuControls(dish) {
    const lines = dishLines(dish);
    const total = lines.reduce((sum, line) => sum + line.quantity, 0);
    const name = displayName(dish.item);
    if (dish.item.soldOut) return makeElement("span", "sold-out-label", "Sold out");
    if (!total) {
      const wrap = makeElement("div", "dish-action");
      const add = makeElement("button", "add-button", "+ Add");
      add.type = "button";
      add.setAttribute("aria-label", `Add ${name}`);
      add.addEventListener("click", () => dish.customisable ? openCustomiser(dish) : addLine(dish, PLAIN, 1));
      wrap.append(add);
      if (dish.customisable) wrap.append(makeElement("span", "custom-hint", "Customisable"));
      return wrap;
    }
    if (!dish.customisable) {
      return stepper(total, name, () => changeQuantity(lines[0].key, -1), () => changeQuantity(lines[0].key, 1));
    }
    return stepper(total, name,
      () => lines.length === 1 ? changeQuantity(lines[0].key, -1) : openExisting(dish),
      () => openExisting(dish));
  }

  /* ---------- Popup ---------- */
  function openSheet(title, ...body) {
    const close = makeElement("button", "sheet-close", "✕");
    close.type = "button";
    close.setAttribute("aria-label", "Close");
    close.addEventListener("click", () => sheet.close());
    const header = makeElement("div", "sheet-header");
    const heading = makeElement("h2", "", wrappable(title));
    heading.id = "sheet-title";
    header.append(heading, close);
    sheet.replaceChildren(header, ...body);
    if (!sheet.open) sheet.showModal();
  }

  function choiceRow(type, name, text, priceText, checked, disabled) {
    const label = makeElement("label", "sheet-row");
    const input = document.createElement("input");
    input.type = type;
    input.name = name;
    input.value = text;
    input.checked = checked && !disabled;
    input.disabled = disabled;
    label.append(input, makeElement("span", "sheet-row-text", text), makeElement("span", "sheet-row-price", priceText));
    return { label, input };
  }

  function group(title, hint, rows) {
    const fieldset = makeElement("fieldset", "sheet-group");
    fieldset.append(makeElement("legend", "", title), makeElement("p", "sheet-hint", hint), ...rows.map((r) => r.label));
    return fieldset;
  }

  /* editing = an existing cart line being changed from the order screen */
  function openCustomiser(dish, editing) {
    const previous = editing?.selection;
    const form = makeElement("div", "sheet-body");
    const { options } = dish.item;
    // An item already in the order stays editable whatever the menu filter says.
    const blocked = editing ? () => false : blockedByDiet;
    const firstAllowed = options.findIndex((o) => !blocked(optionKind(dish.item, o)));
    const optionRows = options.length > 1 ? options.map((o, i) =>
      choiceRow("radio", "variant", o.label, money(o.price), i === (previous ? previous.optionIndex : firstAllowed), blocked(optionKind(dish.item, o)))) : [];
    if (optionRows.length) form.append(group("Choose an option", "Pick one", optionRows));

    const firstChoice = dish.choices.find((c) => !blocked(choiceKind(c)));
    const choiceRows = dish.choices.map((c) =>
      choiceRow("radio", "choice", c, "", c === (previous ? previous.choice : firstChoice), blocked(choiceKind(c))));
    if (choiceRows.length) form.append(group("Choose your preference", "Pick one", choiceRows));

    const addonRows = dish.addons.map((a) =>
      choiceRow("checkbox", "addon", a.name, `+ ${money(a.price)}`, Boolean(previous?.addonNames.includes(a.name)), false));
    if (addonRows.length) form.append(group("Add-ons", "Optional", addonRows));

    const confirm = makeElement("button", "sheet-confirm");
    confirm.type = "button";
    const read = () => ({
      optionIndex: optionRows.length ? optionRows.findIndex((r) => r.input.checked) : 0,
      choice: choiceRows.find((r) => r.input.checked)?.input.value || "",
      addonNames: addonRows.filter((r) => r.input.checked).map((r) => r.input.value)
    });
    const update = () => {
      const selection = read();
      const option = options[selection.optionIndex];
      confirm.disabled = !option || (choiceRows.length > 0 && !selection.choice);
      if (!option) { confirm.textContent = "Not available with this filter"; return; }
      const extra = dish.addons.filter((a) => selection.addonNames.includes(a.name)).reduce((s, a) => s + a.price, 0);
      const quantity = editing ? editing.quantity : 1;
      confirm.textContent = `${editing ? "Update item" : "Add item"} · ${money((Number(option.price) + extra) * quantity)}`;
    };
    form.addEventListener("change", update);
    confirm.addEventListener("click", () => {
      const selection = read();
      const quantity = editing ? editing.quantity : 1;
      if (editing) cart.delete(editing.key);
      sheet.close();
      addLine(dish, selection, quantity);
    });
    update();
    openSheet(displayName(dish.item), form, confirm);
  }

  /* Shown when a customisable dish is already in the order. */
  function openExisting(dish) {
    const lines = dishLines(dish);
    if (!lines.length) { sheet.close(); return; }
    const body = makeElement("div", "sheet-body");
    body.append(makeElement("p", "sheet-hint", "Already in your order. Add more of the same, or make a new one."));
    lines.forEach((line) => {
      const row = makeElement("div", "existing-line");
      const text = makeElement("div", "existing-text");
      text.append(makeElement("span", "", lineDescription(line) || "Regular"), makeElement("small", "", `${money(line.price)} each`));
      const change = (delta) => { changeQuantity(line.key, delta); openExisting(dish); };
      row.append(text, stepper(line.quantity, displayName(dish.item), () => change(-1), () => change(1)));
      body.append(row);
    });
    const last = cart.get(lastAdded.get(dish.id)) || lines[lines.length - 1];
    const actions = makeElement("div", "sheet-actions");
    const fresh = makeElement("button", "sheet-secondary", "Add new");
    fresh.type = "button";
    fresh.addEventListener("click", () => openCustomiser(dish));
    const repeat = makeElement("button", "sheet-confirm", "Repeat last");
    repeat.type = "button";
    repeat.addEventListener("click", () => { sheet.close(); changeQuantity(last.key, 1); });
    actions.append(fresh, repeat);
    openSheet(displayName(dish.item), body, actions);
  }

  function setCollapsed(section, collapsed) {
    section.classList.toggle("collapsed", collapsed);
    section.querySelector(".section-toggle").setAttribute("aria-expanded", String(!collapsed));
    updateQuickBar();
  }

  /* Slim bar shown once search and filters have scrolled away. */
  let currentSection = null;
  function updateQuickBar() {
    const show = orderScreen.hidden && menuTools.getBoundingClientRect().bottom < 0;
    quickBar.hidden = !show;
    const sections = [...content.querySelectorAll(".menu-section:not([hidden])")];
    currentSection = sections.filter((section) => section.getBoundingClientRect().top <= 90).pop() || sections[0] || null;
    currentCategory.textContent = currentSection?.dataset.title || "Menu";
    nav.querySelectorAll("button").forEach((button) => button.classList.toggle("active", button.dataset.target === currentSection?.id));
    quickBar.querySelectorAll("[data-diet]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.diet === selectedDiet())));
  }

  let orderMode = "dine";
  try { orderMode = sessionStorage.getItem("sodium-mode") === "home" ? "home" : "dine"; } catch { /* storage blocked */ }
  function showOrderMode() {
    const empty = !cart.size;
    document.getElementById("order-tabs").hidden = empty;
    document.getElementById("waiter-note").hidden = empty || orderMode !== "dine";
    document.getElementById("share-box").hidden = empty || orderMode !== "home";
    document.querySelectorAll("#order-tabs button").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.mode === orderMode)));
    document.getElementById("order-intro").textContent = `Your order is not placed yet. Check your items, then ${orderMode === "dine" ? "call the waiter" : "copy your order"}.`;
  }

  function renderMenu() {
    MENU_DATA.forEach((category, categoryIndex) => {
      const section = makeElement("section", "menu-section");
      section.id = `category-${categoryIndex}`;
      const heading = makeElement("h2", "section-heading");
      const toggle = makeElement("button", "section-toggle");
      toggle.type = "button";
      toggle.setAttribute("aria-expanded", "true");
      toggle.append(makeElement("span", "section-name", category.name), makeElement("i", "section-chevron"));
      toggle.addEventListener("click", () => setCollapsed(section, !section.classList.contains("collapsed")));
      heading.append(toggle);
      section.dataset.title = category.name;
      section.append(heading);

      category.items.forEach((item, itemIndex) => {
        const row = makeElement("article", "menu-item");
        row.dataset.name = `${item.name} ${category.name}`.toLocaleLowerCase();
        row.dataset.type = dietTypes(item).join(" ");
        const nameWrap = makeElement("div", "item-name");
        dietTypes(item).forEach((type) => nameWrap.append(makeElement("i", `diet-dot ${type}`, "")));
        nameWrap.append(makeElement("span", "dish-name", wrappable(displayName(item))));
        const dish = buildDish(item, category.name, `${categoryIndex}-${itemIndex}`);
        const prices = makeElement("div", "price-list");
        prices.append(makeElement("span", "price-label", priceText(item)));
        const info = makeElement("div", "item-info");
        if (item.soldOut) row.classList.add("sold-out");
        if (item.tag) info.append(makeElement("span", "dish-tag", `★ ${item.tag}`));
        info.append(nameWrap, prices);
        const slot = makeElement("div", "item-action");
        slot.append(buildMenuControls(dish));
        slots.push({ dish, slot });
        row.append(info, slot);
        section.append(row);
      });
      content.append(section);

      const button = makeElement("button", "category-link");
      button.append(makeElement("span", "", category.name), makeElement("span", "category-count"));
      button.type = "button";
      button.dataset.target = section.id;
      button.addEventListener("click", () => {
        setCategories(false);
        setCollapsed(section, false);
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
        const dietMatch = diet === "all" || item.dataset.type.split(" ").includes(diet);
        item.hidden = !(textMatch && dietMatch);
        if (!item.hidden) { hasVisible = true; visibleCount += 1; }
      });
      section.hidden = !hasVisible;
      const link = nav.querySelector(`[data-target="${section.id}"]`);
      if (link) {
        link.hidden = !hasVisible;
        link.querySelector(".category-count").textContent = String(section.querySelectorAll(".menu-item:not([hidden])").length);
      }
    });
    emptyState.hidden = visibleCount > 0;
    updateQuickBar();
    slots.forEach(({ dish, slot }) => {
      slot.closest(".menu-item").querySelector(".price-label").textContent = priceText(dish.item);
    });
  }

  function syncMenuControls() {
    slots.forEach(({ dish, slot }) => {
      const hadFocus = slot.contains(document.activeElement);
      slot.replaceChildren(buildMenuControls(dish));
      if (hadFocus) slot.querySelector("button:last-of-type")?.focus({ preventScroll: true });
    });
  }

  function calculateBill(subtotal) {
    const rows = [["Subtotal", money(subtotal)]];
    const taxes = !TAX_CONFIG.enabled ? [] : TAX_CONFIG.type === "IGST"
      ? [["IGST", TAX_CONFIG.igst]]
      : [["CGST", TAX_CONFIG.cgst], ["SGST", TAX_CONFIG.sgst]];
    let total = subtotal;
    taxes.forEach(([name, rate]) => {
      const amount = Math.round(subtotal * rate) / 100;
      total += amount;
      rows.push([`${name} (${rate}%)`, money(amount)]);
    });
    total = Math.round(total * 100) / 100;
    if (TAX_CONFIG.roundOff) {
      const rounded = Math.round(total);
      const difference = Math.round((rounded - total) * 100) / 100;
      if (difference) rows.push(["Round off", `${difference > 0 ? "+" : "−"}${money(Math.abs(difference))}`]);
      total = rounded;
    }
    return { rows, total };
  }

  /* Plain-text order for copying. */
  function orderText() {
    const items = [...cart.values()].map((line, index) => {
      const description = lineDescription(line);
      return `${index + 1}. ${displayName(line.dish.item)}${description ? ` (${description})` : ""} x ${line.quantity}`;
    });
    return ["Sodium by Pearl Heights - Order request", "", ...items, "",
      "Name:", "Phone:", "", "Bill will be provided by the restaurant."].join("\n");
  }

  async function copyText(text) {
    try { await navigator.clipboard.writeText(text); return true; } catch { /* try the older way */ }
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.className = "sr-only";
    document.body.append(area);
    area.select();
    let copied = false;
    try { copied = document.execCommand("copy"); } catch { /* not supported */ }
    area.remove();
    return copied;
  }

  function renderTotals(subtotal) {
    orderTotals.replaceChildren();
    const addRow = (label, value, className = "order-total-row") => {
      const row = makeElement("div", className);
      row.append(makeElement("span", "", label), makeElement("strong", "", value));
      orderTotals.append(row);
    };
    const { rows, total } = calculateBill(subtotal);
    rows.forEach(([label, value], index) => addRow(label, value, index ? "order-tax-row" : "order-total-row"));
    const taxed = TAX_CONFIG.enabled;
    if (taxed) addRow("Estimated total", money(total), "order-total-row grand-total");
    if (!taxed) orderTotals.append(makeElement("p", "tax-note", "Taxes are not included in the prices shown above."));
    else if (TAX_CONFIG.gstin) orderTotals.append(makeElement("p", "tax-note", `GSTIN: ${TAX_CONFIG.gstin}`));
  }

  function renderOrder() {
    orderItems.replaceChildren();
    let subtotal = 0;
    if (!cart.size) orderItems.append(makeElement("p", "empty-order", "Your order is empty. Go back to the menu to add dishes."));
    cart.forEach((line, key) => {
      subtotal += line.price * line.quantity;
      const name = displayName(line.dish.item);
      const row = makeElement("div", "order-line");
      const details = makeElement("div", "order-line-details");
      details.append(makeElement("strong", "order-dish", wrappable(name)));
      const description = lineDescription(line);
      const meta = makeElement("div", "order-meta");
      if (description) meta.append(makeElement("span", "order-variant", description));
      details.append(meta);
      if (line.quantity > 1) details.append(makeElement("span", "order-price", `${money(line.price)} each`));
      if (line.dish.customisable) {
        const edit = makeElement("button", "text-button edit-button", "Edit");
        edit.type = "button";
        edit.setAttribute("aria-label", `Edit ${name}`);
        edit.addEventListener("click", () => openCustomiser(line.dish, line));
        meta.append(edit);
      }
      const addMore = () => line.dish.customisable ? openExisting(line.dish) : changeQuantity(key, 1);
      const controls = stepper(line.quantity, name, () => changeQuantity(key, -1), addMore);
      controls.classList.add("quantity-controls");
      row.append(details, controls, makeElement("strong", "line-total", money(line.price * line.quantity)));
      orderItems.append(row);
    });
    renderTotals(subtotal);
    showOrderMode();
    document.getElementById("disclaimer").hidden = !cart.size;
    document.getElementById("copy-status").textContent = "";
  }

  function showOrder() {
    renderOrder();
    intro.hidden = true;
    menuTools.hidden = true;
    setCategories(false);
    categoryToggle.hidden = true;
    content.hidden = true;
    emptyState.hidden = true;
    orderScreen.hidden = false;
    quickBar.hidden = true;
    updateCartButton();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function showMenu() {
    orderScreen.hidden = true;
    intro.hidden = false;
    menuTools.hidden = false;
    categoryToggle.hidden = false;
    content.hidden = false;
    setCategories(false);
    applyFilters();
    syncMenuControls();
    updateCartButton();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function setCategories(open) {
    nav.hidden = !open;
    backdrop.hidden = !open;
    categoryToggle.setAttribute("aria-expanded", String(open));
    toggleLabel.textContent = open ? "Close" : "Menu";
  }
  categoryToggle.addEventListener("click", () => setCategories(nav.hidden));
  backdrop.addEventListener("click", () => setCategories(false));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !nav.hidden) { setCategories(false); categoryToggle.focus(); }
  });

  // Tapping the dimmed background closes the popup.
  sheet.addEventListener("click", (event) => { if (event.target === sheet) sheet.close(); });
  document.getElementById("copy-order").addEventListener("click", async () => {
    const copied = await copyText(orderText());
    document.getElementById("copy-status").textContent = copied
      ? "✓ Order copied. Paste it in a message to our staff."
      : "Could not copy. Please take a screenshot of your order instead.";
  });
  function renderHotelInfo() {
    const { phone, address, hours, fssai } = HOTEL_INFO;
    const dial = `tel:${phone.replace(/[^+\d]/g, "")}`;
    if (phone) {
      const call = document.getElementById("call-hotel");
      call.href = dial;
      call.textContent = `📞 Call ${phone}`;
      call.hidden = false;
    }
    if (!(phone || address || hours || fssai)) return;
    const footer = document.getElementById("site-footer");
    footer.append(makeElement("p", "footer-brand", "SODIUM"));
    if (address) footer.append(makeElement("p", "", address));
    if (hours) footer.append(makeElement("p", "", `Open: ${hours}`));
    if (phone) {
      const link = makeElement("a", "", phone);
      link.href = dial;
      footer.append(link);
    }
    if (fssai) footer.append(makeElement("p", "", `FSSAI Lic. No. ${fssai}`));
    footer.hidden = false;
  }

  renderHotelInfo();
  renderMenu();
  restoreCart();
  search.addEventListener("input", () => {
    content.querySelectorAll(".menu-section.collapsed").forEach((section) => setCollapsed(section, false));
    applyFilters();
  });
  document.getElementById("quick-search").addEventListener("click", () => {
    menuTools.scrollIntoView({ behavior: "instant", block: "start" });
    search.focus({ preventScroll: true });
  });
  quickBar.querySelectorAll("[data-diet]").forEach((button) => button.addEventListener("click", () => {
    const section = currentSection;
    document.querySelector(`input[name="diet-filter"][value="${button.dataset.diet}"]`).checked = true;
    applyFilters();
    // Stay at the same place in the menu after filtering.
    const target = section && !section.hidden ? section : content.querySelector(".menu-section:not([hidden])");
    target?.scrollIntoView({ behavior: "instant", block: "start" });
    updateQuickBar();
  }));
  document.querySelectorAll("#order-tabs button").forEach((button) => button.addEventListener("click", () => {
    orderMode = button.dataset.mode;
    try { sessionStorage.setItem("sodium-mode", orderMode); } catch { /* storage blocked */ }
    showOrderMode();
  }));
  window.addEventListener("scroll", updateQuickBar, { passive: true });
  document.querySelectorAll('input[name="diet-filter"]').forEach((radio) => radio.addEventListener("change", applyFilters));
  viewOrder.addEventListener("click", showOrder);
  document.getElementById("back-to-menu").addEventListener("click", showMenu);
  document.getElementById("show-menu-again").addEventListener("click", showMenu);
  applyFilters();
  updateCartButton();
})();
