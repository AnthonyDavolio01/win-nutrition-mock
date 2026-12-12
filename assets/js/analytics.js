/* WIN Nutrition — one analytics loader for every page.

   Drop Owen's IDs into WIN_ANALYTICS below and every page reports to GA4, Meta
   and TikTok from here. With the IDs blank the script is inert: no third-party
   tag loads, no cookie is set, no request leaves the page.

   Site events are fired as a `win:event` CustomEvent on `document`:
     view_item, add_to_cart, begin_checkout, purchase
   They are mapped to the platform names below, so the store code never needs to
   know which pixels exist. */
window.WIN_ANALYTICS = window.WIN_ANALYTICS || {
  ga4: "",          // "G-XXXXXXXXXX"
  metaPixel: "",    // Meta pixel ID, 15 digits
  tiktokPixel: ""   // TikTok pixel ID
};

(function () {
  var cfg = window.WIN_ANALYTICS || {};
  var MAP = {
    view_item: "ViewContent",
    add_to_cart: "AddToCart",
    begin_checkout: "InitiateCheckout",
    purchase: "Purchase"
  };

  function addScript(src, async) {
    var s = document.createElement("script");
    s.src = src;
    if (async) s.async = true;
    document.head.appendChild(s);
  }

  if (cfg.ga4) {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    gtag("js", new Date());
    gtag("config", cfg.ga4, { send_page_view: true });
    addScript("https://www.googletagmanager.com/gtag/js?id=" + encodeURIComponent(cfg.ga4), true);
  }

  if (cfg.metaPixel) {
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () { n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments); };
      if (!f._fbq) f._fbq = n;
      n.push = n; n.loaded = !0; n.version = "2.0"; n.queue = [];
      t = b.createElement(e); t.async = !0; t.src = v;
      s = b.getElementsByTagName(e)[0]; s.parentNode.insertBefore(t, s);
    }(window, document, "script", "https://connect.facebook.net/en_US/fbevents.js");
    fbq("init", cfg.metaPixel);
    fbq("track", "PageView");
  }

  if (cfg.tiktokPixel) {
    var w = window, d = document;
    w.TiktokAnalyticsObject = "ttq";
    var ttq = w.ttq = w.ttq || [];
    ttq.methods = ["page", "track", "identify", "instances", "debug", "on", "off", "once", "ready", "alias", "group", "enableCookie", "disableCookie"];
    ttq.setAndDefer = function (t, e) { t[e] = function () { t.push([e].concat(Array.prototype.slice.call(arguments, 0))); }; };
    for (var i = 0; i < ttq.methods.length; i++) ttq.setAndDefer(ttq, ttq.methods[i]);
    ttq.load = function (id) { ttq._i = ttq._i || {}; ttq._t = ttq._t || {}; ttq._o = ttq._o || {}; addScript("https://analytics.tiktok.com/i18n/pixel/events.js", true); ttq._i[id] = []; ttq._t[id] = +new Date(); ttq._o[id] = {}; };
    ttq.load(cfg.tiktokPixel);
    ttq.page();
  }

  function send(name, params) {
    params = params || {};
    if (cfg.ga4 && window.gtag) window.gtag("event", name, params);
    if (cfg.metaPixel && window.fbq) {
      if (MAP[name]) window.fbq("track", MAP[name], params);
      else window.fbq("trackCustom", name, params);
    }
    if (cfg.tiktokPixel && window.ttq) window.ttq.track(MAP[name] || name, params);
  }

  document.addEventListener("win:event", function (e) {
    if (!e.detail || !e.detail.name) return;
    send(e.detail.name, e.detail.params);
  });

  // Expose a manual trigger for pages that do not fire a CustomEvent.
  window.winTrack = send;
})();
