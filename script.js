(() => {
  "use strict";

  // Nav scrollspy
  const navLinks = [...document.querySelectorAll("[data-nav]")];
  const navTargets = navLinks
    .map((a) => {
      const id = a.getAttribute("data-nav");
      const el = document.getElementById(id);
      // Only page sections are tracked. #cv is a download link, not a
      // section, and near the page end it can't be told apart from Process.
      return el && el.tagName === "SECTION" ? { id, el } : null;
    })
    .filter(Boolean);

  const setActiveNav = (id) => {
    navLinks.forEach((a) => {
      a.classList.toggle("active", a.getAttribute("data-nav") === id);
    });
  };

  // The active item is the last target whose top has passed 40% of the
  // viewport. Targets are in page order, so a later match wins.
  let spyQueued = false;
  const updateActiveNav = () => {
    spyQueued = false;
    const line = window.innerHeight * 0.4;
    let current = null;
    navTargets.forEach(({ id, el }) => {
      if (el.getBoundingClientRect().top <= line) current = id;
    });
    setActiveNav(current);
  };
  const queueActiveNav = () => {
    if (spyQueued) return;
    spyQueued = true;
    requestAnimationFrame(updateActiveNav);
  };
  if (navTargets.length) {
    window.addEventListener("scroll", queueActiveNav, { passive: true });
    window.addEventListener("resize", queueActiveNav);
    updateActiveNav();
  }

  // Mobile nav toggle
  const burger = document.getElementById("nav-burger");
  const navLinksEl = document.getElementById("nav-links");
  if (burger && navLinksEl) {
    burger.addEventListener("click", () => {
      const open = navLinksEl.classList.toggle("open");
      burger.setAttribute("aria-expanded", String(open));
    });
    navLinksEl.querySelectorAll("a").forEach((a) => {
      a.addEventListener("click", () => {
        navLinksEl.classList.remove("open");
        burger.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Light / dark switch. The head script in index.html sets the starting
  // theme; a click flips it and remembers the choice for the next visit.
  const root = document.documentElement;
  const themeBtn = document.getElementById("theme-toggle");
  const themeColor = document.querySelector('meta[name="theme-color"]');
  const setTheme = (theme) => {
    root.setAttribute("data-theme", theme);
    if (themeColor) themeColor.content = theme === "dark" ? "#121314" : "#F2F3F4";
  };
  const savedTheme = () => {
    try { return localStorage.getItem("theme"); } catch (e) { return null; }
  };
  if (themeBtn) {
    themeBtn.addEventListener("click", () => {
      const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
      setTheme(next);
      try { localStorage.setItem("theme", next); } catch (e) { /* still switches for this visit */ }
    });
  }
  // Until the visitor picks one, follow their system if it changes.
  const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
  if (systemDark.addEventListener) {
    systemDark.addEventListener("change", (e) => {
      if (!savedTheme()) setTheme(e.matches ? "dark" : "light");
    });
  }

  // Work filter
  const filterButtons = document.querySelectorAll("[data-filter]");
  const workCards = document.querySelectorAll(".work-card");

  const applyFilter = (filter) => {
    const visible = [];
    workCards.forEach((card) => {
      const show = filter === "all" || card.dataset.category === filter;
      card.classList.toggle("filtered-out", !show);
      card.classList.remove("is-wide");
      if (show) visible.push(card);
    });
    // An odd count would leave a gap in the two-column grid, so the first
    // visible project becomes the full-width featured card.
    if (visible.length % 2 === 1) visible[0].classList.add("is-wide");
    filterButtons.forEach((btn) => {
      const active = btn.dataset.filter === filter;
      btn.classList.toggle("tag-selected", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  };

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => applyFilter(btn.dataset.filter));
  });
  applyFilter("all");

  // Copy email address. The "Email me" button needs a mail app on the
  // visitor's computer; copying works for people on webmail too.
  const copyBtn = document.getElementById("copy-email");
  const copyStatus = document.getElementById("copy-status");
  if (copyBtn) {
    let resetTimer;
    const copyText = async (text) => {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return;
      }
      // Fallback for older browsers and plain-http pages.
      const field = document.createElement("textarea");
      field.value = text;
      field.setAttribute("readonly", "");
      field.style.position = "absolute";
      field.style.left = "-9999px";
      document.body.appendChild(field);
      field.select();
      const ok = document.execCommand("copy");
      field.remove();
      if (!ok) throw new Error("copy failed");
    };
    copyBtn.addEventListener("click", async () => {
      try {
        await copyText(copyBtn.dataset.email);
      } catch (e) {
        return; // the address is visible next to the button, so it can still be selected by hand
      }
      // Swap the copy icon for a check for two seconds, and announce it for
      // screen readers (the button itself has no visible text).
      clearTimeout(resetTimer);
      copyBtn.classList.add("is-copied");
      if (copyStatus) copyStatus.textContent = copyBtn.dataset.copied;
      resetTimer = setTimeout(() => {
        copyBtn.classList.remove("is-copied");
        if (copyStatus) copyStatus.textContent = "";
      }, 2000);
    });
  }

  // Section entrance (styles in styles.css). Blocks drop in one after another
  // as they come on screen: on first load that cascades through the nav, the
  // hero and whatever else is visible; after that, each block plays the
  // first time it is scrolled to.
  clearTimeout(window.__revealFallback);
  const REVEAL_MS = 450;  // matches the transition in styles.css
  const STAGGER_MS = 120; // gap between blocks that enter together
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealBlocks = [...document.querySelectorAll("[data-reveal]")];
  const revealDone = new Map(); // block -> promise that settles when its entrance ends
  const finishReveal = new Map();
  revealBlocks.forEach((block) => {
    revealDone.set(block, new Promise((resolve) => finishReveal.set(block, resolve)));
  });

  let nextSlot = 0;
  const reveal = (block) => {
    const now = performance.now();
    const at = Math.max(now, nextSlot);
    nextSlot = at + STAGGER_MS;
    setTimeout(() => {
      block.classList.add("is-revealed");
      setTimeout(finishReveal.get(block), REVEAL_MS);
    }, at - now);
  };

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealBlocks.forEach((block) => {
      block.classList.add("is-revealed");
      finishReveal.get(block)();
    });
  } else {
    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries
          .filter((e) => e.isIntersecting)
          .map((e) => e.target)
          // several blocks can arrive in one batch; cascade them top to bottom
          .sort((a, b) => (a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1))
          .forEach((block) => {
            revealObserver.unobserve(block);
            reveal(block);
          });
      },
      { rootMargin: "0px 0px -8% 0px" }
    );
    revealBlocks.forEach((block) => revealObserver.observe(block));
  }

  const whenRevealed = (el) => revealDone.get(el.closest("[data-reveal]")) || Promise.resolve();

  // "TV turning on" image reveal (styles in styles.css). Each image switches
  // on once its section has finished entering and the image has loaded: the
  // hero portrait right after the hero arrives, project banners the first
  // time they are scrolled into view.
  const imageReady = (box) => {
    const img = box.querySelector("img");
    if (!img || img.complete) return Promise.resolve();
    return new Promise((resolve) => {
      img.addEventListener("load", resolve, { once: true });
      img.addEventListener("error", resolve, { once: true });
    });
  };
  const turnOn = (box) =>
    Promise.all([imageReady(box), whenRevealed(box)]).then(() => box.classList.add("tv-on"));

  document.querySelectorAll('[data-tv="load"]').forEach(turnOn);

  const scrollTvs = document.querySelectorAll('[data-tv="scroll"]');
  if ("IntersectionObserver" in window) {
    const tvObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          tvObserver.unobserve(entry.target);
          const img = entry.target.querySelector("img");
          // Lazy images may not have started loading yet; ask for them now.
          if (img) img.loading = "eager";
          turnOn(entry.target);
        });
      },
      { threshold: 0.35 }
    );
    scrollTvs.forEach((box) => tvObserver.observe(box));
  } else {
    scrollTvs.forEach(turnOn);
  }
})();
