/* WIN Nutrition — shared storefront behaviour
   Cart, drawer, subscription plans, gallery, accordions, newsletter. No framework. */

import { PRODUCTS } from "./products.js";

const KEY = "win.cart.v1";
const money = (n) => "$" + n.toFixed(2);

/* ---------------- cart state ---------------- */
function read() {
  try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch { return []; }
}
function write(items) {
  localStorage.setItem(KEY, JSON.stringify(items));
  renderCount();
  document.dispatchEvent(new CustomEvent("cart:change", { detail: items }));
}
function addLine(productId, plan, freq, qty = 1) {
  const p = PRODUCTS[productId];
  if (!p) return;
  const key = `${productId}|${plan}|${plan === "sub" ? freq : "once"}`;
  const items = read();
  const found = items.find((i) => i.key === key);
  if (found) found.qty += qty;
  else items.push({ key, id: productId, plan, freq, qty, price: plan === "sub" ? p.subscriptionPrice : p.price });
  write(items);
}
function setQty(key, qty) {
  const items = read();
  const it = items.find((i) => i.key === key);
  if (!it) return;
  if (qty <= 0) { write(items.filter((i) => i.key !== key)); return; }
  it.qty = qty; write(items);
}
function remove(key) { write(read().filter((i) => i.key !== key)); }
function total() { return read().reduce((s, i) => s + i.price * i.qty, 0); }
function count() { return read().reduce((s, i) => s + i.qty, 0); }

/* ---------------- cart count ---------------- */
function renderCount() {
  const n = count();
  document.querySelectorAll(".cart-count").forEach((el) => {
    el.textContent = n;
    el.dataset.empty = n === 0 ? "true" : "false";
  });
  document.querySelectorAll("[data-cart-count-mobile]").forEach((el) => { el.textContent = n ? `(${n})` : ""; });
}

/* ---------------- toast ---------------- */
let toastTimer;
function toast(msg) {
  let el = document.querySelector(".toast");
  if (!el) {
    el = document.createElement("div");
    el.className = "toast";
    el.setAttribute("role", "status");
    el.innerHTML = `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4"><path d="M20 6 9 17l-5-5"/></svg><span></span>`;
    document.body.appendChild(el);
  }
  el.querySelector("span").textContent = msg;
  el.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove("show"), 2600);
}
export { toast, money, addLine, setQty, remove, read, total, count, openDrawer, closeDrawer };

/* ---------------- drawer ---------------- */
function buildDrawer() {
  if (document.querySelector(".drawer")) return;
  const mask = document.createElement("div");
  mask.className = "drawer-mask";
  const d = document.createElement("aside");
  d.className = "drawer";
  d.setAttribute("aria-label", "Shopping cart");
  d.setAttribute("role", "dialog");
  d.innerHTML = `
    <div class="drawer-head">
      <h3>Your cart</h3>
      <button class="drawer-close" aria-label="Close cart">
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M18 6 6 18M6 6l12 12"/></svg>
      </button>
    </div>
    <div class="drawer-body"></div>
    <div class="drawer-foot">
      <div class="drawer-sub"><span>Subtotal</span><b data-subtotal>$0.00</b></div>
      <a class="btn btn--gold btn--block" href="/checkout.html">Checkout <span class="arrow">→</span></a>
      <p class="drawer-note">Free US shipping on $50+</p>
    </div>`;
  document.body.append(mask, d);
  mask.addEventListener("click", closeDrawer);
  d.querySelector(".drawer-close").addEventListener("click", closeDrawer);
}
function openDrawer() {
  buildDrawer();
  document.querySelector(".drawer-mask").classList.add("open");
  document.querySelector(".drawer").classList.add("open");
  document.body.style.overflow = "hidden";
  renderDrawer();
}
function closeDrawer() {
  document.querySelector(".drawer-mask")?.classList.remove("open");
  document.querySelector(".drawer")?.classList.remove("open");
  document.body.style.overflow = "";
}
function renderDrawer() {
  const d = document.querySelector(".drawer");
  if (!d) return;
  const items = read();
  const body = d.querySelector(".drawer-body");
  if (!items.length) {
    body.innerHTML = `<p class="drawer-empty">Nothing here yet.<br><a href="/shop.html" style="color:var(--gold-bright)">Browse the shop →</a></p>`;
  } else {
    body.innerHTML = items.map((i) => {
      const p = PRODUCTS[i.id];
      const sub = i.plan === "sub" ? `Auto-ship · ${labelFor(i.freq)}` : "One-time";
      return `<div class="line-item">
        <img src="${p.images[0].src}" alt="${p.name}">
        <div>
          <div class="li-name">${p.name}</div>
          <div class="li-sub">${sub}</div>
          <div class="li-actions">
            <span class="qty">
              <button data-dec="${i.key}" aria-label="Decrease quantity">−</button>
              <span>${i.qty}</span>
              <button data-inc="${i.key}" aria-label="Increase quantity">+</button>
            </span>
            <button class="li-remove" data-rm="${i.key}">Remove</button>
          </div>
        </div>
        <div class="li-price">${money(i.price * i.qty)}</div>
      </div>`;
    }).join("");
  }
  d.querySelector("[data-subtotal]").textContent = money(total());
}
function labelFor(freq) {
  return ({ "30": "every 30 days", "45": "every 45 days", "60": "every 60 days" })[freq] || `every ${freq} days`;
}
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-inc],[data-dec],[data-rm]");
  if (!t) return;
  if (t.dataset.inc) { const k = t.dataset.inc; const i = read().find((x) => x.key === k); setQty(k, i.qty + 1); }
  if (t.dataset.dec) { const k = t.dataset.dec; const i = read().find((x) => x.key === k); setQty(k, i.qty - 1); }
  if (t.dataset.rm) { remove(t.dataset.rm); toast("Removed from cart"); }
  renderDrawer();
});
document.querySelectorAll("[data-open-cart]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); openDrawer(); }));

/* ---------------- add to cart buttons (product cards) ---------------- */
document.addEventListener("click", (e) => {
  const btn = e.target.closest("[data-quick-add]");
  if (!btn) return;
  e.preventDefault();
  const id = btn.dataset.quickAdd;
  const scope = btn.closest("[data-plan-scope]");
  const plan = scope?.querySelector("[data-quick-sub]")?.checked ? "sub" : "once";
  const freq = scope?.querySelector("[data-quick-sub]")?.checked ? "30" : "45";
  addLine(id, plan, freq, 1);
  const cc = document.querySelector(".cart-count");
  cc?.classList.add("bump"); setTimeout(() => cc?.classList.remove("bump"), 420);
  toast(`${PRODUCTS[id].name} added`);
  openDrawer();
});

/* ---------------- PDP buy box -------------------------------------------------
   NOTE: on product.html the page's own inline module owns the plan/qty/add logic
   (it needs the product id before this module can run). This block only handles
   pages where a plan scope exists but is driven by quick-add (e.g. shop.html), so
   it must NOT bind qty/plan/add controls or they get double-bound.

   The PDP (product.html) binds its own plan/qty/add handler in its inline module,
   because it needs the product id, which is only known after the page resolves
   ?id=. So store.js binds NOTHING here — doing both double-adds every item. */

/* ---------------- gallery ----------------------------------------------
   NOTE: product.html builds its gallery from ?id= in its own inline module and
   binds its own listeners, then marks the gallery data-page-owned. Skip those
   here or every dot/thumb/arrow gets two handlers and the slide index jumps by 2. */
document.querySelectorAll("[data-gallery]:not([data-page-owned])").forEach((g) => {
  const track = g.querySelector(".g-track");
  const slides = [...g.querySelectorAll(".g-slide")];
  const dots = [...g.querySelectorAll(".g-dot")];
  const thumbs = [...g.querySelectorAll(".g-thumb")];
  const prev = g.querySelector(".g-nav--prev");
  const next = g.querySelector(".g-nav--next");
  let idx = 0;
  const go = (n) => {
    idx = (n + slides.length) % slides.length;
    track.style.transform = `translateX(-${idx * 100}%)`;
    dots.forEach((d, i) => d.setAttribute("aria-selected", String(i === idx)));
    thumbs.forEach((d, i) => d.setAttribute("aria-selected", String(i === idx)));
  };
  if (slides.length < 2) { prev?.setAttribute("hidden", ""); next?.setAttribute("hidden", ""); }
  prev?.addEventListener("click", () => go(idx - 1));
  next?.addEventListener("click", () => go(idx + 1));
  dots.forEach((d, i) => d.addEventListener("click", () => go(i)));
  thumbs.forEach((d, i) => d.addEventListener("click", () => go(i)));

  // swipe
  let startX = null, startY = null, dragging = false;
  const main = g.querySelector(".g-main");
  main.addEventListener("touchstart", (e) => {
    if (e.touches.length !== 1) return;
    startX = e.touches[0].clientX; startY = e.touches[0].clientY; dragging = true;
    track.style.transition = "none";
  }, { passive: true });
  main.addEventListener("touchmove", (e) => {
    if (!dragging || startX == null) return;
    const dx = e.touches[0].clientX - startX;
    const dy = e.touches[0].clientY - startY;
    if (Math.abs(dx) > Math.abs(dy)) {
      track.style.transform = `translateX(calc(-${idx * 100}% + ${dx}px))`;
      e.preventDefault?.();
    }
  }, { passive: true });
  main.addEventListener("touchend", (e) => {
    if (!dragging) return;
    dragging = false;
    track.style.transition = "";
    const dx = (e.changedTouches[0].clientX - startX);
    if (Math.abs(dx) > 48) go(idx + (dx < 0 ? 1 : -1));
    else go(idx);
    startX = startY = null;
  });
  // keyboard
  main.setAttribute("tabindex", "0");
  main.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight") go(idx + 1);
    if (e.key === "ArrowLeft") go(idx - 1);
  });
  go(0);
});

/* ---------------- accordions ---------------- */
document.querySelectorAll(".acc-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    const panel = document.getElementById(btn.getAttribute("aria-controls"));
    const open = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!open));
    panel.classList.toggle("open", !open);
  });
});

/* ---------------- newsletter / forms ---------------- */
document.querySelectorAll("[data-form]").forEach((f) => {
  f.addEventListener("submit", (e) => {
    e.preventDefault();
    const email = f.querySelector("input[type=email]");
    if (email && !email.checkValidity()) { email.focus(); return; }
    const ok = f.querySelector("[data-form-ok]");
    if (ok) { ok.hidden = false; }
    const btn = f.querySelector("button[type=submit]");
    if (btn) { btn.textContent = "Preview complete"; btn.disabled = true; }
    if (email) email.value = "";
    toast("Demo only. Nothing was sent.");
  });
});

/* ---------------- crashout film band ----------------
   Plays only while on screen, respects reduced-motion, and lets the user pause. */
const film = document.getElementById("crashout-film");
if (film) {
  const toggle = document.getElementById("film-toggle");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const playIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg>`;
  const pauseIcon = `<svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="4" width="4" height="16" rx="1"/><rect x="14" y="4" width="4" height="16" rx="1"/></svg>`;
  let userPaused = false;

  const setIcon = () => {
    const paused = film.paused;
    toggle.innerHTML = paused ? playIcon : pauseIcon;
    toggle.setAttribute("aria-label", paused ? "Play video" : "Pause video");
  };

  if (!reduce) {
    // only fetch + play when the band is actually visible
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !userPaused) film.play().catch(() => {});
        else film.pause();
      });
    }, { threshold: 0.25 });
    io.observe(film);

    // play() resolves asynchronously — sync the icon once it settles
    film.addEventListener("play", setIcon);
    film.addEventListener("pause", setIcon);
  } else {
    toggle.innerHTML = playIcon;
    toggle.setAttribute("aria-label", "Play video");
  }

  toggle.addEventListener("click", () => {
    if (film.paused) { userPaused = false; film.play().catch(() => {}); }
    else { userPaused = true; film.pause(); }
    setIcon();
  });

  // hero film loads eagerly; the idle upgrade only applies to the lazily-preloaded variant
  if (film.preload === "metadata") {
    const start = () => { film.preload = "auto"; film.load(); };
    if ("requestIdleCallback" in window) requestIdleCallback(start, { timeout: 2500 });
    else setTimeout(start, 1200);
  } else {
    film.play().catch(() => {});
  }
}

/* ---------------- nav ---------------- */
const nav = document.querySelector(".nav");
if (nav) {
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 8);
  onScroll(); addEventListener("scroll", onScroll, { passive: true });
  document.querySelector(".nav-burger")?.addEventListener("click", () => {
    document.body.classList.toggle("nav-open");
  });
  document.querySelectorAll(".nav-links a").forEach((a) =>
    a.addEventListener("click", () => document.body.classList.remove("nav-open"))
  );
  addEventListener("pageshow", () => document.body.classList.remove("nav-open"));
}

/* ---------------- intro: WN monogram split ----------------
   Runs once per landing. Hold the lockup, part the W and N, then
   reveal the film underneath. Skipped on repeat visits in the same
   session, and skipped entirely for reduced-motion users. */
const intro = document.getElementById("intro");
if (intro) {
  const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const seen = (() => {
    try { return sessionStorage.getItem("win.intro.v1") === "1"; }
    catch { return false; }
  })();

  if (reduce || seen) {
    intro.classList.add("is-done");
  } else {
    try { sessionStorage.setItem("win.intro.v1", "1"); } catch {}
    let done = false;
    const finish = () => {
      if (done) return;
      done = true;
      intro.classList.add("is-done");
    };

    const split = () => {
      intro.classList.add("is-split");
      setTimeout(finish, 1000);
    };

    // Drive the sequence with plain timers so a hidden tab or headless render
    // can't stall it (rAF does not fire when document.hidden is true).
    intro.classList.add("is-in");
    setTimeout(split, 700);
    // absolute deadline: whatever else happens, the film is reachable in 2s
    setTimeout(finish, 2100);

    intro.addEventListener("animationend", (e) => {
      if (e.animationName === "introOut") finish();
    });
    // if the visitor scrolls or clicks during the intro, get out of the way
    addEventListener("wheel", finish, { once: true, passive: true });
    addEventListener("touchstart", finish, { once: true, passive: true });
    addEventListener("keydown", finish, { once: true });
  }
}

/* ---------------- init ---------------- */
renderCount();
buildDrawer();
