/* ============================================================
   WELLREAD — shop interactions
   ============================================================ */
(function () {
  "use strict";

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const money = (n) => "$" + n.toFixed(2);
  const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  /* ---------- Catalogue ---------- */
  const books = [
    { id: "dune", title: "Dune", author: "Frank Herbert", category: "Sci-Fi", price: 18, c1: "#123f42", c2: "#0b2b2d", accent: "#e7b45f", pattern: "p-orb", why: "The desert, the politics, the dread. Still the best argument for reading slowly.", desc: "A noble family takes control of a desert planet and discovers that the spice beneath its sands is worth more than any throne." },
    { id: "secret-history", title: "The Secret History", author: "Donna Tartt", category: "Fiction", price: 19, c1: "#c8a2a6", c2: "#a97d82", accent: "#f4e9dd", pattern: "p-arc", why: "A campus novel with the temperature of a thriller and the manners of a tragedy.", desc: "A group of classics students at a small New England college take their studies a little too far." },
    { id: "piranesi", title: "Piranesi", author: "Susanna Clarke", category: "Fiction", price: 16, c1: "#d8c7a4", c2: "#b9a37c", accent: "#2b4d4b", pattern: "p-grid", why: "The strangest, gentlest book we've read this year. Best taken slowly, with tea.", desc: "Piranesi lives in a house of endless halls and tides. Then he finds evidence that he is not alone." },
    { id: "braiding", title: "Braiding Sweetgrass", author: "Robin Wall Kimmerer", category: "Nonfiction", price: 20, c1: "#6b7d55", c2: "#4c5c3b", accent: "#e8dcae", pattern: "p-wave", why: "Botany and gratitude in the same book. We've never recommended anything quite like it.", desc: "A botanist and member of the Citizen Potawatomi Nation writes about the meeting point of indigenous wisdom and science." },
    { id: "psalm", title: "A Psalm for the Wild-Built", author: "Becky Chambers", category: "Sci-Fi", price: 15, c1: "#9c4f3a", c2: "#753526", accent: "#f0d7a0", pattern: "p-sun", why: "A small, kind book about tea, robots and what people need. Read it on a slow day.", desc: "A tea monk meets a robot in the wilderness, and together they ask: what do people need?" },
    { id: "small-things", title: "Small Things Like These", author: "Claire Keegan", category: "Fiction", price: 15, c1: "#2f4858", c2: "#1c303c", accent: "#e3b15e", pattern: "p-stripe", why: "Quiet, sharp, and about the cost of doing the decent thing. Under 120 pages.", desc: "In 1985, a coal merchant in Ireland discovers a secret at the local convent and must decide what to do." },
    { id: "short-history", title: "A Short History of Nearly Everything", author: "Bill Bryson", category: "History", price: 17, c1: "#4a5d78", c2: "#2c3a51", accent: "#dce4ec", pattern: "p-orb", why: "The best 'I didn't know that' book we know. Fine for dipping in and out of.", desc: "A tour of the universe, the earth and everything in between, told with curiosity and good jokes." },
    { id: "dispossessed", title: "The Dispossessed", author: "Ursula K. Le Guin", category: "Sci-Fi", price: 18, c1: "#b8823c", c2: "#8a5924", accent: "#f6e6c0", pattern: "p-grid", why: "Two moons, two societies, one impossible question. Le Guin at her clearest.", desc: "A physicist leaves his anarchist moon for the wealthy world next door, and sees both societies anew." },
    { id: "warmth", title: "The Warmth of Other Suns", author: "Isabel Wilkerson", category: "History", price: 19, c1: "#a34e37", c2: "#712f22", accent: "#f2d5a8", pattern: "p-arc", why: "Big history told through three lives. We learned more from this than a whole shelf of textbooks.", desc: "The story of the Great Migration, told through three people who left the American South." },
    { id: "night", title: "Night", author: "Elie Wiesel", category: "Nonfiction", price: 14, c1: "#3a3a44", c2: "#1f1f27", accent: "#e0c98b", pattern: "p-stripe", why: "Short, and impossible to forget. We keep it near the counter.", desc: "A memoir of survival in the Holocaust, written in the spare, plain language of witness." },
    { id: "milk-honey", title: "Milk and Honey", author: "Rupi Kaur", category: "Poetry", price: 14, c1: "#d2a9a0", c2: "#a97c74", accent: "#fff3e8", pattern: "p-sun", why: "For the person who says they don't read poetry. Give it a chapter.", desc: "Short poems on love, loss, the body and beginning again." },
    { id: "creative-act", title: "The Creative Act", author: "Rick Rubin", category: "Nonfiction", price: 24, c1: "#1f2d2b", c2: "#111b1a", accent: "#c8d6b0", pattern: "p-wave", why: "Not a how-to — more a set of permissions. Useful whether you paint or file spreadsheets.", desc: "Short reflections on attention, taste and making things, from a legendary record producer." },
    { id: "fun-home", title: "Fun Home", author: "Alison Bechdel", category: "Graphic", price: 21, c1: "#7d95a3", c2: "#4c6373", accent: "#f3e7c9", pattern: "p-grid", why: "A graphic memoir that does things with a page we didn't think were possible.", desc: "Alison Bechdel revisits her childhood and her father's life in this award-winning graphic memoir." },
    { id: "salt-fat-acid", title: "Salt Fat Acid Heat", author: "Samin Nosrat", category: "Nonfiction", price: 22, c1: "#c9a23c", c2: "#8f6c1d", accent: "#fff4d2", pattern: "p-orb", why: "The cookbook that explains why, rather than just what. We've all cooked from it.", desc: "A guide to the four elements of good cooking, with recipes and a lot of confidence." }
  ];

  const bookById = (id) => books.find((b) => b.id === id);

  /* ---------- Cart state ---------- */
  const STORAGE_KEY = "wellread-cart";
  let cart = [];
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (Array.isArray(saved)) {
      cart = saved.filter((i) => bookById(i.id) && Number(i.qty) > 0)
                  .map((i) => ({ id: i.id, qty: Number(i.qty) }));
    }
  } catch (e) { cart = []; }

  function saveCart() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(cart)); } catch (e) { /* storage unavailable */ }
  }
  function cartCount() { return cart.reduce((n, i) => n + i.qty, 0); }
  function cartTotal() { return cart.reduce((n, i) => n + bookById(i.id).price * i.qty, 0); }

  function addToCart(id) {
    const item = cart.find((i) => i.id === id);
    if (item) item.qty += 1;
    else cart.push({ id: id, qty: 1 });
    saveCart();
    updateCartUI();
    showToast(bookById(id).title + " added to your bag");
  }
  function changeQty(id, delta) {
    const item = cart.find((i) => i.id === id);
    if (!item) return;
    item.qty += delta;
    if (item.qty <= 0) cart = cart.filter((i) => i.id !== id);
    saveCart();
    updateCartUI();
  }
  function removeFromCart(id) {
    cart = cart.filter((i) => i.id !== id);
    saveCart();
    updateCartUI();
  }

  function updateCartUI() {
    const count = cartCount();
    $$("#bagCount").forEach((el) => { el.textContent = count; });
    $$("#drawerCount").forEach((el) => { el.textContent = "(" + count + ")"; });
    $$("#drawerTotal").forEach((el) => { el.textContent = money(cartTotal()); });

    const itemsRoot = $("#drawerItems");
    if (!itemsRoot) return;
    if (!cart.length) {
      itemsRoot.innerHTML = '<div class="drawer__empty"><span aria-hidden="true">✳</span><p>Your bag is empty.</p><p>Good things are on the shelves.</p></div>';
      return;
    }
    itemsRoot.innerHTML = cart.map((item) => {
      const b = bookById(item.id);
      return '<div class="drawer-item">' +
        '<div class="cover drawer-item__cover ' + b.pattern + '" style="--c1:' + b.c1 + ';--c2:' + b.c2 + ';--accent:' + b.accent + '">' +
          '<span class="cover__title">' + escapeHTML(b.title) + '</span></div>' +
        '<div><h3>' + escapeHTML(b.title) + '</h3><p>' + escapeHTML(b.author) + '</p>' +
          '<div class="qty"><button type="button" data-qty="-1" data-id="' + b.id + '" aria-label="Decrease quantity of ' + escapeHTML(b.title) + '">−</button>' +
          '<span>' + item.qty + '</span><button type="button" data-qty="1" data-id="' + b.id + '" aria-label="Increase quantity of ' + escapeHTML(b.title) + '">+</button></div></div>' +
        '<div class="drawer-item__right"><strong>' + money(b.price * item.qty) + '</strong>' +
          '<button class="remove-btn" type="button" data-remove="' + b.id + '">Remove</button></div></div>';
    }).join("");
  }

  function escapeHTML(str) {
    return String(str).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }

  /* ---------- Bag drawer ---------- */
  const drawer = $("#bagDrawer");
  const overlay = $("#drawerOverlay");
  let lastFocused = null;

  function openDrawer() {
    if (!drawer || !overlay) return;
    lastFocused = document.activeElement;
    overlay.hidden = false;
    drawer.classList.add("is-open");
    drawer.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    const close = $("#closeBag", drawer);
    if (close) close.focus();
  }
  function closeDrawer() {
    if (!drawer || !overlay) return;
    overlay.hidden = true;
    drawer.classList.remove("is-open");
    drawer.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused && typeof lastFocused.focus === "function") lastFocused.focus();
  }

  $$("#bagBtn").forEach((btn) => btn.addEventListener("click", openDrawer));
  if ($("#closeBag")) $("#closeBag").addEventListener("click", closeDrawer);
  if (overlay) overlay.addEventListener("click", closeDrawer);
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") { closeDrawer(); closeModal(); }
  });
  if ($("#drawerItems")) {
    $("#drawerItems").addEventListener("click", (e) => {
      const qtyBtn = e.target.closest("[data-qty]");
      const removeBtn = e.target.closest("[data-remove]");
      if (qtyBtn) changeQty(qtyBtn.dataset.id, Number(qtyBtn.dataset.qty));
      if (removeBtn) removeFromCart(removeBtn.dataset.remove);
    });
  }
  if ($("#checkoutBtn")) {
    $("#checkoutBtn").addEventListener("click", () => {
      setMsg($("#checkoutMsg"), "Demo checkout — your bag is saved, but no payment was taken.", "success");
    });
  }

  /* ---------- Toast ---------- */
  let toastTimer;
  function showToast(text) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = text;
    toast.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove("is-visible"), 2400);
  }

  /* ---------- Book detail modal ---------- */
  let modal = null;
  function closeModal() {
    if (!modal) return;
    modal.remove();
    modal = null;
    document.body.style.overflow = "";
  }
  function openBookModal(id) {
    const b = bookById(id);
    if (!b) return;
    closeModal();
    modal = document.createElement("div");
    modal.className = "modal-overlay";
    modal.innerHTML =
      '<div class="modal" role="dialog" aria-modal="true" aria-labelledby="modalTitle">' +
        '<button class="icon-btn modal__close" type="button" aria-label="Close book details">×</button>' +
        '<div class="cover modal__cover ' + b.pattern + '" style="--c1:' + b.c1 + ';--c2:' + b.c2 + ';--accent:' + b.accent + '">' +
          '<span class="cover__top">wellread &middot; ' + b.category + '</span>' +
          '<span class="cover__title">' + escapeHTML(b.title) + '</span>' +
          '<span class="cover__author">' + escapeHTML(b.author) + '</span></div>' +
        '<div class="modal__body"><p class="eyebrow">' + escapeHTML(b.category) + ' &middot; ' + money(b.price) + '</p>' +
          '<h2 id="modalTitle">' + escapeHTML(b.title) + '</h2>' +
          '<p class="modal__author">by ' + escapeHTML(b.author) + '</p>' +
          '<p>' + escapeHTML(b.desc) + '</p>' +
          '<p class="modal__why"><strong>Why we picked it:</strong> ' + escapeHTML(b.why) + '</p>' +
          '<button class="btn btn--rust" type="button" data-modal-add="' + b.id + '">Add to bag — ' + money(b.price) + '</button></div>' +
      '</div>';
    document.body.appendChild(modal);
    document.body.style.overflow = "hidden";
    $(".modal__close", modal).focus();
    modal.addEventListener("click", (e) => {
      if (e.target === modal || e.target.closest(".modal__close")) closeModal();
      const add = e.target.closest("[data-modal-add]");
      if (add) { addToCart(add.dataset.modalAdd); closeModal(); openDrawer(); }
    });
  }

  /* ---------- Shop: render / filter / sort ---------- */
  const grid = $("#bookGrid");
  const search = $("#searchInput");
  const sort = $("#sortSelect");
  const resultCount = $("#resultCount");
  const emptyState = $("#emptyState");
  const filterBar = $("#filters");
  const state = { filter: "All", query: "", sort: "featured" };

  function coverMarkup(b) {
    return '<div class="cover ' + b.pattern + '" style="--c1:' + b.c1 + ';--c2:' + b.c2 + ';--accent:' + b.accent + '">' +
      '<span class="cover__top">wellread &middot; ' + escapeHTML(b.category) + '</span>' +
      '<span class="cover__title">' + escapeHTML(b.title) + '</span>' +
      '<span class="cover__author">' + escapeHTML(b.author) + '</span></div>';
  }

  function renderBooks() {
    if (!grid) return;
    let list = books.filter((b) => {
      const matchesCat = state.filter === "All" || b.category === state.filter;
      const q = state.query.trim().toLowerCase();
      const matchesQuery = !q || (b.title + " " + b.author + " " + b.category).toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });

    if (state.sort === "price-asc") list = list.slice().sort((a, b) => a.price - b.price);
    else if (state.sort === "price-desc") list = list.slice().sort((a, b) => b.price - a.price);
    else if (state.sort === "title") list = list.slice().sort((a, b) => a.title.localeCompare(b.title));

    grid.innerHTML = list.map((b) =>
      '<article class="book-card">' + coverMarkup(b) +
        '<div class="book-card__meta"><span class="book-card__cat">' + escapeHTML(b.category) + '</span>' +
          '<span class="book-card__price">' + money(b.price) + '</span></div>' +
        '<h3>' + escapeHTML(b.title) + '</h3>' +
        '<p class="book-card__author">' + escapeHTML(b.author) + '</p>' +
        '<div class="book-card__foot">' +
          '<button class="add-btn" type="button" data-add="' + b.id + '">Add to bag</button>' +
          '<button class="details-btn" type="button" data-detail="' + b.id + '" aria-label="More about ' + escapeHTML(b.title) + '">i</button>' +
        '</div></article>'
    ).join("");

    if (resultCount) {
      resultCount.textContent = state.filter === "All" && !state.query
        ? "Showing all " + list.length + " books"
        : "Showing " + list.length + (list.length === 1 ? " book" : " books");
    }
    if (emptyState) emptyState.hidden = list.length !== 0;
  }

  if (filterBar) {
    filterBar.addEventListener("click", (e) => {
      const chip = e.target.closest(".chip");
      if (!chip) return;
      state.filter = chip.dataset.filter;
      $$(".chip", filterBar).forEach((c) => c.classList.toggle("is-selected", c === chip));
      renderBooks();
    });
  }
  if (search) search.addEventListener("input", (e) => { state.query = e.target.value; renderBooks(); });
  if (sort) sort.addEventListener("change", (e) => { state.sort = e.target.value; renderBooks(); });
  if (grid) {
    grid.addEventListener("click", (e) => {
      const add = e.target.closest("[data-add]");
      const detail = e.target.closest("[data-detail]");
      if (add) {
        addToCart(add.dataset.add);
        add.textContent = "Added ✓";
        add.classList.add("is-added");
        setTimeout(() => { add.textContent = "Add to bag"; add.classList.remove("is-added"); }, 1400);
      }
      if (detail) openBookModal(detail.dataset.detail);
    });
  }
  if ($("#clearFilters")) {
    $("#clearFilters").addEventListener("click", () => {
      state.filter = "All"; state.query = "";
      if (search) search.value = "";
      $$(".chip", filterBar || document).forEach((c) => c.classList.toggle("is-selected", c.dataset.filter === "All"));
      renderBooks();
    });
  }

  /* ---------- Forms ---------- */
  function setMsg(el, text, kind) {
    if (!el) return;
    el.textContent = text;
    el.classList.remove("is-error", "is-success");
    if (kind) el.classList.add("is-" + kind);
  }

  const newsletter = $("#newsletterForm");
  if (newsletter) {
    newsletter.addEventListener("submit", (e) => {
      e.preventDefault();
      const input = $("#newsletterEmail", newsletter);
      const msg = $("#newsletterMsg");
      if (!input.value.trim() || !EMAIL_RE.test(input.value.trim())) {
        setMsg(msg, "Please enter a valid email address.", "error");
        input.focus();
        return;
      }
      setMsg(msg, "You're on the list. Watch for the next letter.", "success");
      newsletter.reset();
    });
  }

  const contactForm = $("#contactForm");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      let ok = true;
      const checks = [
        ["cfName", (v) => v.trim().length >= 2, "Please tell us your name."],
        ["cfEmail", (v) => EMAIL_RE.test(v.trim()), "Please enter a valid email address."],
        ["cfSubject", (v) => v !== "", "Please choose a subject."],
        ["cfMessage", (v) => v.trim().length >= 10, "Please write at least ten characters."]
      ];
      checks.forEach(([id, valid, error]) => {
        const input = document.getElementById(id);
        const errEl = document.getElementById("err-" + id.replace("cf", "").toLowerCase());
        const field = input.closest(".field");
        const validInput = valid(input.value);
        field.classList.toggle("has-error", !validInput);
        if (errEl) errEl.textContent = validInput ? "" : error;
        if (!validInput && ok) { input.focus(); ok = false; }
      });
      if (!ok) { setMsg($("#contactMsg"), "Check the highlighted fields and try again.", "error"); return; }
      setMsg($("#contactMsg"), "Thanks! This is a demo form, so nothing was sent — but a real person usually replies within a day.", "success");
      contactForm.reset();
      $$(".field", contactForm).forEach((f) => f.classList.remove("has-error"));
      $$(".field-error", contactForm).forEach((f) => { f.textContent = ""; });
    });
  }

  /* ---------- Mobile nav ---------- */
  const navToggle = $("#navToggle");
  const nav = $("#primaryNav");
  if (navToggle && nav) {
    navToggle.addEventListener("click", () => {
      const open = nav.classList.toggle("is-open");
      navToggle.classList.toggle("is-open", open);
      navToggle.setAttribute("aria-expanded", String(open));
      navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    nav.addEventListener("click", (e) => {
      if (e.target.tagName === "A") {
        nav.classList.remove("is-open");
        navToggle.classList.remove("is-open");
        navToggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  /* ---------- Reveal on scroll ---------- */
  const revealItems = $$(".reveal");
  if ("IntersectionObserver" in window && revealItems.length) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) { entry.target.classList.add("in-view"); observer.unobserve(entry.target); }
      });
    }, { threshold: .12, rootMargin: "0px 0px -40px 0px" });
    revealItems.forEach((el) => observer.observe(el));
  } else {
    revealItems.forEach((el) => el.classList.add("in-view"));
  }

  /* ---------- Footer year ---------- */
  $$("#year, .year").forEach((el) => { el.textContent = new Date().getFullYear(); });

  /* ---------- Init ---------- */
  updateCartUI();
  renderBooks();
})();
