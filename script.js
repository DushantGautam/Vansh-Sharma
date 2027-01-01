/* Navigation, section tracking, and optional motion. No dependencies. */
function initializePortfolio() {
  const cleanups = [];
  const header = document.querySelector(".site-header");
  const toggle = document.querySelector(".nav-toggle");
  const menu = document.querySelector(".nav-menu");
  const links = [...document.querySelectorAll(".nav-menu a")];
  const listen = (target, event, handler, options) => {
    if (!target) return;
    target.addEventListener(event, handler, options);
    cleanups.push(() => target.removeEventListener(event, handler, options));
  };
  const closeMenu = () => {
    menu?.classList.remove("open");
    toggle?.setAttribute("aria-expanded", "false");
  };
  const setHeader = () => header?.classList.toggle("scrolled", window.scrollY > 8);
  setHeader();
  listen(window, "scroll", setHeader, { passive: true });
  listen(toggle, "click", () => {
    const open = toggle.getAttribute("aria-expanded") === "true";
    toggle.setAttribute("aria-expanded", String(!open));
    menu?.classList.toggle("open", !open);
  });
  links.forEach((link) => listen(link, "click", closeMenu));
  listen(document, "keydown", (event) => {
    if (event.key === "Escape" && menu?.classList.contains("open")) {
      closeMenu();
      toggle?.focus();
    }
  });
  listen(window, "resize", () => {
    if (window.innerWidth > 900) closeMenu();
  });
  const year = document.querySelector("#year");
  if (year) year.textContent = String(new Date().getFullYear());
  if ("IntersectionObserver" in window) {
    const sections = [...document.querySelectorAll("main section[id]")];
    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          links.forEach((link) => {
            const active = link.getAttribute("href") === `#${entry.target.id}`;
            link.classList.toggle("active", active);
            if (active) link.setAttribute("aria-current", "location");
            else link.removeAttribute("aria-current");
          });
        });
      },
      { rootMargin: "-15% 0px -65%" },
    );
    sections.forEach((section) => activeObserver.observe(section));
    cleanups.push(() => activeObserver.disconnect());
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      document.body.classList.add("motion-enabled");
      const revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("visible");
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0 },
      );
      document.querySelectorAll(".reveal").forEach((element) => revealObserver.observe(element));
      cleanups.push(() => {
        revealObserver.disconnect();
        document.body.classList.remove("motion-enabled");
      });
    }
  }
  return () => cleanups.forEach((cleanup) => cleanup());
}
initializePortfolio();
