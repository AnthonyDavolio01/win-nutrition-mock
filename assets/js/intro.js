/* Start before the header paints. The closed dialog is inert if JavaScript fails. */
(() => {
  const dialog = document.getElementById("intro");
  const video = document.getElementById("intro-video");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  if (motion.matches || location.hash || !dialog.showModal) return;
  try {
    if (sessionStorage.getItem("win.intro.v2")) return;
    sessionStorage.setItem("win.intro.v2", "1");
  } catch { /* Storage can be disabled. */ }

  const controller = new AbortController();
  const options = { signal: controller.signal };
  let raf, deadline, running = false;
  function finish() {
    if (!dialog.open) return;
    controller.abort();
    cancelAnimationFrame(raf);
    clearTimeout(deadline);
    video.pause();
    dialog.close();
    const hero = document.getElementById("crashout-film");
    if (hero) {
      hero.playbackRate = 1;
      if (motion.matches) hero.pause();
      else if (hero.paused) hero.play().catch(() => {});
    }
  }

  // Match the same product shot under the site's responsive cover crop.
  function reveal(hero) {
    const box = hero.getBoundingClientRect();
    const ratio = video.videoWidth / video.videoHeight;
    const width = Math.max(box.width, box.height * ratio);
    const scale = width / Math.min(video.clientWidth, video.clientHeight * ratio);
    const y = box.top + (box.height - width / ratio) * .42 + width / ratio / 2 - video.clientHeight / 2;
    video.animate([{ transform: "none" }, { transform: `translateY(${y}px) scale(${scale})` }],
      { duration: 720, easing: "cubic-bezier(.32,0,.19,1)", fill: "forwards" });
    const fade = dialog.animate([{ opacity: 1 }, { opacity: 0 }],
      { delay: 485, duration: 260, easing: "ease-in-out", fill: "forwards" });
    fade.onfinish = finish;
  }

  function tick() {
    const hero = document.getElementById("crashout-film");
    const elapsed = video.currentTime - 1.65;
    if (hero && elapsed >= 0) {
      if (!running) {
        running = true;
        hero.currentTime = elapsed;
        hero.play().catch(() => {});
      }
      if (hero.readyState >= 2 && !hero.seeking) {
        const lag = elapsed - hero.currentTime;
        const rate = 1 + Math.max(-.18, Math.min(.18, lag * 5));
        if (Math.abs(rate - hero.playbackRate) > .01) hero.playbackRate = rate;
        if (video.currentTime >= 2.57) {
          hero.playbackRate = 1;
          reveal(hero);
          return;
        }
      }
    }
    raf = requestAnimationFrame(tick);
  }

  dialog.showModal();
  document.getElementById("intro-skip").addEventListener("click", finish, options);
  dialog.addEventListener("cancel", finish, options);
  video.addEventListener("error", finish, options);
  video.addEventListener("ended", finish, options);
  motion.addEventListener("change", finish, options);
  window.addEventListener("pagehide", finish, options);
  window.addEventListener("wheel", finish, { ...options, passive: true });
  window.addEventListener("touchmove", finish, { ...options, passive: true });
  // An unavailable decoder, background tab or stalled request must not trap the visitor.
  deadline = setTimeout(finish, 2600);
  video.addEventListener("playing", () => {
    clearTimeout(deadline);
    deadline = setTimeout(finish, 4600);
  }, { ...options, once: true });
  video.muted = true;
  video.src = matchMedia("(max-width: 850px)").matches
    ? "/assets/video/win-intro-mobile.mp4" : "/assets/video/win-intro-wide.mp4";
  video.play().catch(finish);
  raf = requestAnimationFrame(tick);
})();
