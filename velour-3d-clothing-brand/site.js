// Shared by every page: bag (localStorage), mobile menu, forms, filters, reveals.
(() => {
  const KEY = "velour-bag";
  const money = n => "$" + n.toLocaleString("en-US");
  const root = (document.querySelector('link[href$="style.css"]').getAttribute("href").match(/^(\.\.\/)*/) || [""])[0];
  const read = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; } };
  const write = items => { localStorage.setItem(KEY, JSON.stringify(items)); count(); };
  const count = () => document.querySelectorAll("[data-bag-count]").forEach(el => {
    el.textContent = read().length;
    el.parentElement.classList.add("bump"); setTimeout(() => el.parentElement.classList.remove("bump"), 400);
  });
  const find = slug => { for (const L of window.LOOKS || []) for (const p of L.pieces) if (p[2] === slug) return { L, p }; };

  let toastT;
  const toast = msg => {
    const t = document.getElementById("toast"); if (!t) return;
    t.textContent = msg; t.classList.add("show");
    clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove("show"), 2400);
  };
  const add = (slug, size) => {
    const f = find(slug); if (!f) return;
    write([...read(), { slug, size, name: f.p[0], price: f.p[1], look: f.L.id }]);
  };
  window.Bag = { add, read, toast, money };
  window.toast = toast;

  // size pickers
  document.querySelectorAll("[data-sizes]").forEach(box => box.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    box.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
  }));
  const size = () => document.querySelector("[data-sizes] .on")?.textContent || "M";
  document.querySelectorAll("[data-add]").forEach(b => b.addEventListener("click", () => {
    add(b.dataset.add, size()); toast(`${find(b.dataset.add).p[0]} · size ${size()} added to bag`);
  }));
  document.querySelectorAll("[data-add-look]").forEach(b => b.addEventListener("click", () => {
    const L = window.LOOKS.find(l => l.id === b.dataset.addLook);
    L.pieces.forEach(p => add(p[2], "M"));
    toast(`Complete ${L.word[0] + L.word.slice(1).toLowerCase()} look added to bag`);
  }));

  // bag page
  const list = document.getElementById("bagList");
  const renderBag = () => {
    const items = read();
    if (!items.length) { list.innerHTML = `<p class="lede">Your bag is empty.</p><p><a class="btn" href="${root}collection.html">Explore the collection</a></p>`; return; }
    list.innerHTML = `<ul class="bag-items">${items.map((it, i) => `<li>
        <div class="bag-thumb" style="background:url(${root}assets/bg/${it.look}.jpg) center/cover"><img src="${root}assets/looks/${it.look}.png" alt=""></div>
        <div><a href="${root}products/${it.slug}.html">${it.name}</a><small>Size ${it.size}</small></div>
        <span>${money(it.price)}</span><button data-rm="${i}" aria-label="Remove ${it.name}">Remove</button></li>`).join("")}</ul>
      <div class="bag-total"><span>Total</span><b>${money(items.reduce((s, it) => s + it.price, 0))}</b></div>
      <button class="btn full" id="checkout">Checkout</button>`;
  };
  if (list) {
    renderBag();
    list.addEventListener("click", e => {
      const rm = e.target.closest("[data-rm]");
      if (rm) { const items = read(); items.splice(+rm.dataset.rm, 1); write(items); renderBag(); }
      // shortcut: no payment provider wired up; connect Shopify/Stripe/Razorpay checkout here before selling.
      if (e.target.id === "checkout") toast("Checkout opens with the next drop. Join the private list.");
    });
  }

  // forms — shortcut: no backend, they only confirm locally. Point them at Formspree/Netlify Forms to receive submissions.
  document.querySelectorAll("[data-form]").forEach(f => f.addEventListener("submit", e => {
    e.preventDefault(); f.querySelector(".form-msg").textContent = f.dataset.form; f.reset();
  }));

  // collection filters
  const filters = document.getElementById("filters");
  if (filters) filters.addEventListener("click", e => {
    const b = e.target.closest("button"); if (!b) return;
    filters.querySelectorAll("button").forEach(x => x.classList.toggle("on", x === b));
    document.querySelectorAll("#grid .tile").forEach(t => t.classList.toggle("hide", b.dataset.f !== "all" && t.dataset.g !== b.dataset.f));
  });

  // mobile menu
  const btn = document.querySelector(".menu-btn"), menu = document.getElementById("mobileMenu");
  if (btn) btn.addEventListener("click", () => {
    const open = document.body.classList.toggle("menu-open");
    btn.setAttribute("aria-expanded", open); btn.textContent = open ? "Close" : "Menu";
  });

  // reveals
  const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } }), { threshold: 0.12 });
  document.querySelectorAll("[data-reveal]").forEach(el => io.observe(el));

  count();
})();
