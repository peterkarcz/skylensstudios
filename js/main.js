document.addEventListener("DOMContentLoaded", () => {
  const navLinks = document.querySelectorAll(".desktop-nav a");
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  const servicePages = {
    "drone-roof-inspection.html": "drone-inspections.html",
    "flat-roof-infrared-moisture-survey.html": "infrared-thermography.html",
    "solar-pv-inspections.html": "drone-inspections.html",
    "facade-inspections.html": "drone-inspections.html",
    "drone-stockpile-measurements.html": "drone-mapping.html",
    "drone-data-processing.html": "drone-mapping.html",
    "photogrammetry-services.html": "drone-mapping.html",
    "construction-drone-services.html": "drone-mapping.html",
    "3d-scanning-services.html": "lidar-services.html"
  };
  const activePage = servicePages[currentPage] || currentPage;
  const serviceMenu = document.querySelector(".nav-dropdown");
  const isServicePage = activePage === "services.html" ||
    ["training.html", "aerial-photo-video.html", "drone-mapping.html", "lidar-services.html", "infrared-thermography.html", "drone-inspections.html"].includes(activePage);

  navLinks.forEach((link) => {
    const href = link.getAttribute("href") || "";
    const linkPage = href.split("#")[0].split("?")[0];
    const isActive = linkPage === activePage;

    link.classList.toggle("active", isActive);
    if (isActive) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  if (serviceMenu) {
    serviceMenu.classList.toggle("active", isServicePage);
    serviceMenu.querySelector("summary")?.classList.toggle("active", isServicePage);
  }

  const header = document.querySelector(".site-header");
  const updateHeader = () => {
    header?.classList.toggle("scrolled", window.scrollY > 20);
  };
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("reduced-motion");
  } else if (window.Lenis) {
    const lenis = new window.Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      wheelMultiplier: 0.9,
      touchMultiplier: 1.15,
      lerp: 0.08
    });

    lenis.on("scroll", updateHeader);

    const raf = (time) => {
      lenis.raf(time);
      requestAnimationFrame(raf);
    };
    requestAnimationFrame(raf);

    document.querySelectorAll('a[href^="#"]').forEach((link) => {
      link.addEventListener("click", (event) => {
        const targetId = link.getAttribute("href");
        if (!targetId || targetId === "#") return;
        const target = document.querySelector(targetId);
        if (!target) return;
        event.preventEvent?.();
        event.preventDefault();
        lenis.scrollTo(target, { offset: -82, duration: 1.2 });
      });
    });
  }

  const menu = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".desktop-nav");
  if (menu && nav) {
    nav.id = nav.id || "primary-navigation";
    menu.setAttribute("aria-controls", nav.id);
    menu.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      menu.setAttribute("aria-expanded", open ? "true" : "false");
    });
    menu.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        menu.setAttribute("aria-expanded", "false");
        menu.focus();
      }
    });
    nav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        nav.classList.remove("open");
        menu.setAttribute("aria-expanded", "false");
      });
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("open")) {
        nav.classList.remove("open");
        menu.setAttribute("aria-expanded", "false");
        menu.focus();
      }
    });
  }

  document.querySelectorAll(".faq-item").forEach((item) => {
    const question = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");
    if (question && answer) {
      const answerId = answer.id || `faq-answer-${Math.random().toString(36).slice(2)}`;
      answer.id = answerId;
      question.setAttribute("aria-controls", answerId);
      question.setAttribute("aria-expanded", "false");
      answer.setAttribute("aria-hidden", "true");
      question.addEventListener("click", () => {
        const open = item.classList.toggle("open");
        question.setAttribute("aria-expanded", open ? "true" : "false");
        answer.setAttribute("aria-hidden", open ? "false" : "true");
      });
    }
  });

  document.querySelectorAll("form").forEach((form) => {
    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const submit = form.querySelector('[type="submit"]');
      let status = form.querySelector(".form-status");
      if (!status) {
        status = document.createElement("p");
        status.className = "form-status";
        status.setAttribute("role", "status");
        status.setAttribute("aria-live", "polite");
        form.appendChild(status);
      }
      status.textContent = "Thank you. Your request is ready to be sent.";
      if (submit) {
        submit.textContent = "Request Sent";
        submit.disabled = true;
      }
    });
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });

  document.querySelectorAll(".reveal").forEach((element, index) => {
    element.style.transitionDelay = `${Math.min(index % 4, 3) * 80}ms`;
    observer.observe(element);
  });
});
