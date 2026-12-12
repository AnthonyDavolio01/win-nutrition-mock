/* Start before the header paints. The closed dialog is inert if JavaScript fails.
   The film runs only long enough for the W and N to open; it then dissolves and
   the site itself is underneath. No skip button, no hero hand-off, no scale match. */
(() => {
  const dialog = document.getElementById("intro");
  const video = document.getElementById("intro-video");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  if (motion.matches || location.hash || !dialog.showModal) return;
  try {
    if (sessionStorage.getItem("win.intro.v3")) return;
    sessionStorage.setItem("win.intro.v3", "1");
  } catch { /* Storage can be disabled. */ }

  const controller = new AbortController();
  const options = { signal: controller.signal };
  let deadline, finished = false;

  function finish() {
    if (finished || !dialog.open) return;
    finished = true;
    controller.abort();
    clearTimeout(deadline);
    // dissolve the plate out so the reveal is a fade, not a cut.
    // Short: the intro must never keep a shopper from the Add to Cart button.
    const fade = dialog.animate([{ opacity: 1 }, { opacity: 0 }],
      { duration: 220, easing: "ease-out", fill: "forwards" });
    fade.onfinish = () => {
      video.pause();
      dialog.close();
      const hero = document.getElementById("crashout-film");
      if (hero && !motion.matches && hero.paused) hero.play().catch(() => {});
    };
  }

  dialog.showModal();
  dialog.addEventListener("cancel", finish, options);
  video.addEventListener("error", finish, options);
  // the clip ends exactly when the letters are open, so this is the natural exit
  video.addEventListener("ended", finish, options);
  motion.addEventListener("change", finish, options);
  window.addEventListener("pagehide", finish, options);
  window.addEventListener("wheel", finish, { ...options, passive: true });
  window.addEventListener("touchmove", finish, { ...options, passive: true });

  // A stalled or undecodable video must not trap the visitor.
  deadline = setTimeout(finish, 1600);
  video.addEventListener("playing", () => {
    clearTimeout(deadline);
    deadline = setTimeout(finish, 1600);
  }, { ...options, once: true });

  video.muted = true;
  video.src = matchMedia("(max-width: 850px)").matches
    ? "/assets/video/intro-mobile.mp4" : "/assets/video/intro-wide.mp4";
  video.play().catch(finish);
})();
