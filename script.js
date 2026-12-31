/* ================= PORTFOLIO JAVASCRIPT ================= */

/* ---------- Mobile Hamburger Menu ---------- */

function initMobileMenu() {
  const menuToggle = document.getElementById("menuToggle");
  const navMenu = document.getElementById("navMenu");

  if (!menuToggle || !navMenu) {
    console.warn("Mobile menu elements were not found.");
    return;
  }

  const closeMenu = () => {
    navMenu.classList.remove("active");
    menuToggle.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation menu");
  };

  const toggleMenu = (event) => {
    event.preventDefault();
    event.stopPropagation();

    const isOpen = !navMenu.classList.contains("active");

    navMenu.classList.toggle("active", isOpen);
    menuToggle.classList.toggle("active", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute(
      "aria-label",
      isOpen ? "Close navigation menu" : "Open navigation menu"
    );
  };

  // Use pointerdown as well as click so the button works reliably on phones.
  menuToggle.addEventListener("click", toggleMenu);

  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("click", (event) => {
    if (
      navMenu.classList.contains("active") &&
      !navMenu.contains(event.target) &&
      !menuToggle.contains(event.target)
    ) {
      closeMenu();
    }
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 768) {
      closeMenu();
    }
  });
}


/* ---------- Changing Hero Line ---------- */

function initChangingLine() {
  const tag = document.querySelector(".tag");

  if (!tag) return;

  const titles = [
    "Software Engineer",
    "Full-Stack Developer",
    "Web Developer"
  ];

  let currentIndex = 0;

  const changeTitle = () => {
    tag.classList.add("changing");

    setTimeout(() => {
      tag.textContent = titles[currentIndex];
      currentIndex = (currentIndex + 1) % titles.length;
      tag.classList.remove("changing");
    }, 250);
  };

  // Show the first title immediately.
  tag.textContent = titles[0];
  currentIndex = 1;

  // Change every 2.2 seconds.
  setInterval(changeTitle, 2200);
}


/* ---------- Active Navigation Link ---------- */

function initActiveNavigation() {
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll("nav ul li a");

  if (!sections.length || !navLinks.length) return;

  window.addEventListener("scroll", () => {
    let current = "home";

    sections.forEach((section) => {
      const sectionTop = section.offsetTop - 150;

      if (window.scrollY >= sectionTop) {
        current = section.id;
      }
    });

    navLinks.forEach((link) => {
      const href = link.getAttribute("href");
      const isActive = href === `#${current}`;

      link.classList.toggle("active-link", isActive);
    });
  });
}


/* ---------- Start Everything ---------- */

/* ---------- Dark / Light Theme ---------- */

function initThemeToggle() {
  const toggle = document.getElementById("themeToggle");
  if (!toggle) return;

  const apply = (theme) => {
    document.documentElement.dataset.theme = theme;
    document.documentElement.style.colorScheme = theme;
    document.documentElement.style.background = theme === "light" ? "#f4f6fb" : "#070b16";
    localStorage.setItem("portfolio-theme", theme);
    toggle.innerHTML = theme === "light"
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
    const label = theme === "light" ? "Switch to dark mode" : "Switch to light mode";
    toggle.setAttribute("aria-label", label);
    toggle.setAttribute("title", label);
  };

  apply(document.documentElement.dataset.theme || "dark");

  toggle.addEventListener("click", () => {
    apply(document.documentElement.dataset.theme === "light" ? "dark" : "light");
  });
}


document.addEventListener("DOMContentLoaded", () => {
  initThemeToggle();
  initMobileMenu();
  initChangingLine();
  initActiveNavigation();
});
