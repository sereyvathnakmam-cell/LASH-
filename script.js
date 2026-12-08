/* lash_lashes — Eyelash Beauty Website Script */

document.addEventListener("DOMContentLoaded", () => {
  const hamburger = document.getElementById("hamburger");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");
  const navbar = document.querySelector(".navbar");
  const scrollProgress = document.getElementById("scrollProgress");
  const backToTop = document.getElementById("backToTop");

  // Mobile Hamburger Menu Toggle
  const closeMenu = () => {
    if (navMenu && navMenu.classList.contains("active")) {
      navMenu.classList.remove("active");
      const icon = hamburger?.querySelector("i");
      if (icon) {
        icon.classList.add("fa-bars");
        icon.classList.remove("fa-xmark");
      }
    }
  };

  if (hamburger && navMenu) {
    hamburger.addEventListener("click", (e) => {
      e.stopPropagation();
      navMenu.classList.toggle("active");
      const icon = hamburger.querySelector("i");
      if (icon) {
        icon.classList.toggle("fa-bars");
        icon.classList.toggle("fa-xmark");
      }
    });
  }

  navLinks.forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  // Close mobile menu when clicking outside or pressing Escape
  document.addEventListener("click", (e) => {
    if (navMenu && navMenu.classList.contains("active")) {
      if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
        closeMenu();
      }
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  // Scroll Effects: Active Nav Link, Navbar Shrink, Progress Bar, Back-to-Top
  const sections = document.querySelectorAll("section");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    if (navbar) {
      navbar.classList.toggle("scrolled", scrollY > 40);
    }

    if (scrollProgress) {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollY / docHeight) * 100 : 0;
      scrollProgress.style.width = `${progress}%`;
    }

    if (backToTop) {
      backToTop.classList.toggle("visible", scrollY > 400);
    }

    let currentSectionId = "";
    const scrollPosition = scrollY + 110;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      if (
        scrollPosition >= sectionTop &&
        scrollPosition < sectionTop + sectionHeight
      ) {
        currentSectionId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentSectionId}`) {
        link.classList.add("active");
      }
    });
  });

  if (backToTop) {
    backToTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Collection Category Filter & Search (keeps item cards untouched)
  const filterPills = document.querySelectorAll(".filter-pill");
  const searchInput = document.getElementById("collectionSearch");
  const cards = document.querySelectorAll(".collection-grid > *");
  const toolKeywords = ["tweezer", "curler", "remover", "bond", "seal"];

  let activeFilter = "all";

  const filterCards = () => {
    const query = (searchInput?.value || "").trim().toLowerCase();

    cards.forEach((card) => {
      const text = card.textContent.toLowerCase();
      const isTool = toolKeywords.some((kw) => text.includes(kw));

      const matchesCategory =
        activeFilter === "all" ||
        (activeFilter === "tools" && isTool) ||
        (activeFilter === "lash" && !isTool);

      const matchesSearch = !query || text.includes(query);

      card.style.display = matchesCategory && matchesSearch ? "" : "none";
    });
  };

  filterPills.forEach((pill) => {
    pill.addEventListener("click", () => {
      filterPills.forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      activeFilter = pill.dataset.filter || "all";
      filterCards();
    });
  });

  if (searchInput) {
    searchInput.addEventListener("input", filterCards);
  }
});
