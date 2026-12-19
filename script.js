/* =====================================================================
   SANKET & KARUNA — STAGE 5 INTERACTIONS
   ===================================================================== */

(function () {
  "use strict";

  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Scroll Reveal Observer */
  const revealEls = document.querySelectorAll(".reveal");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealEls.forEach((el) => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -10px 0px" }
    );
    revealEls.forEach((el) => observer.observe(el));
  }

  /* 2. Active Nav Pill */
  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-pill");
  if ("IntersectionObserver" in window && sections.length && navLinks.length) {
    const navObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === "#" + id);
            });
          }
        });
      },
      { threshold: 0.35 }
    );
    sections.forEach((sec) => navObserver.observe(sec));
  }

  /* 3. Wedding Countdown (11 Feb 2027, 11:39 AM IST) */
  const targetTime = new Date("2027-02-11T11:39:00+05:30").getTime();
  const daysEl = document.getElementById("cd-days");
  const hoursEl = document.getElementById("cd-hours");
  const minsEl = document.getElementById("cd-mins");

  function updateCountdown() {
    if (!daysEl || !hoursEl || !minsEl) return;
    const diff = targetTime - Date.now();
    if (diff <= 0) {
      daysEl.textContent = "0";
      hoursEl.textContent = "00";
      minsEl.textContent = "00";
      return;
    }
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    daysEl.textContent = String(days);
    hoursEl.textContent = String(hours).padStart(2, "0");
    minsEl.textContent = String(mins).padStart(2, "0");
  }
  updateCountdown();
  setInterval(updateCountdown, 30000);

  /* 4. Gallery Carousel Arrows + Lightbox */
  const carousel = document.getElementById("gallery-carousel");
  document.getElementById("gal-prev")?.addEventListener("click", () => {
    carousel?.scrollBy({ left: -280, behavior: "smooth" });
  });
  document.getElementById("gal-next")?.addEventListener("click", () => {
    carousel?.scrollBy({ left: 280, behavior: "smooth" });
  });

  const slides = [...document.querySelectorAll(".gallery-slide")];
  const lightbox = document.getElementById("lightbox");
  const lbImg = lightbox?.querySelector("img");
  let activeIdx = 0;

  function openLightbox(idx) {
    if (!lightbox || !lbImg || !slides.length) return;
    activeIdx = (idx + slides.length) % slides.length;
    lbImg.src = slides[activeIdx].dataset.full;
    lightbox.classList.add("is-open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    if (!lightbox || !lbImg) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    lbImg.removeAttribute("src");
    document.body.style.overflow = "";
  }

  slides.forEach((btn, i) => btn.addEventListener("click", () => openLightbox(i)));
  lightbox?.querySelector(".lightbox-close")?.addEventListener("click", closeLightbox);
  lightbox?.querySelector(".lightbox-prev")?.addEventListener("click", () => openLightbox(activeIdx - 1));
  lightbox?.querySelector(".lightbox-next")?.addEventListener("click", () => openLightbox(activeIdx + 1));
  lightbox?.addEventListener("click", (e) => { if (e.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", (e) => {
    if (!lightbox?.classList.contains("is-open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") openLightbox(activeIdx - 1);
    if (e.key === "ArrowRight") openLightbox(activeIdx + 1);
  });

  /* 5. Gentle Falling Rose Petals Canvas */
  const canvas = document.getElementById("petals-canvas");
  if (!canvas || prefersReduced) return;
  const ctx = canvas.getContext("2d");

  let width = 0;
  let height = 0;
  const petals = [];
  const PETAL_COUNT = 18;
  const COLORS = [
    "rgba(199, 75, 123, 0.50)",
    "rgba(222, 128, 160, 0.48)",
    "rgba(182, 62, 104, 0.42)",
    "rgba(235, 173, 190, 0.54)"
  ];

  function resize() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
  }

  function createPetal(randomY) {
    return {
      x: Math.random() * width,
      y: randomY ? Math.random() * height : -20 - Math.random() * 60,
      size: 5 + Math.random() * 6,
      speedY: 0.4 + Math.random() * 0.55,
      speedX: -0.2 + Math.random() * 0.45,
      swayAmp: 0.25 + Math.random() * 0.45,
      swayFreq: 0.008 + Math.random() * 0.011,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.016,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      phase: Math.random() * Math.PI * 2
    };
  }

  resize();
  window.addEventListener("resize", resize);
  for (let i = 0; i < PETAL_COUNT; i++) petals.push(createPetal(true));

  let frame = 0;
  function animate() {
    ctx.clearRect(0, 0, width, height);
    frame++;
    for (let i = 0; i < petals.length; i++) {
      const p = petals[i];
      p.y += p.speedY;
      p.x += p.speedX + Math.sin(frame * p.swayFreq + p.phase) * p.swayAmp;
      p.angle += p.spin;
      if (p.y > height + 30 || p.x < -30 || p.x > width + 30) {
        petals[i] = createPetal(false);
        continue;
      }
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.angle);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.moveTo(0, -p.size);
      ctx.bezierCurveTo(p.size * 0.9, -p.size * 0.6, p.size * 0.8, p.size * 0.8, 0, p.size);
      ctx.bezierCurveTo(-p.size * 0.8, p.size * 0.8, -p.size * 0.9, -p.size * 0.6, 0, -p.size);
      ctx.fill();
      ctx.restore();
    }
    requestAnimationFrame(animate);
  }
  animate();
})();

/* =====================================================================
   STAGE 7 POLISH INTERACTIONS
   - Scroll-linked gentle parallax on palace scenes
   - Optional music toggle (paused by default)
   - Dynamic gold progress dots for Udaipur gallery
   ===================================================================== */
(function () {
  "use strict";
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* 1. Gentle Scroll-Linked Parallax */
  const parallaxImgs = [...document.querySelectorAll(".scene-bg img[data-parallax]")];
  if (parallaxImgs.length && !prefersReduced) {
    let ticking = false;
    function updateParallax() {
      const vh = window.innerHeight;
      parallaxImgs.forEach((img) => {
        const rect = img.closest(".palace-scene").getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > vh) return;
        const progress = (rect.top + rect.height / 2 - vh / 2) / vh;
        const shift = Math.max(-18, Math.min(18, progress * -26));
        img.style.transform = `scale(1.06) translateY(${shift.toFixed(1)}px)`;
      });
      ticking = false;
    }
    window.addEventListener("scroll", () => {
      if (!ticking) {
        requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }, { passive: true });
    updateParallax();
  }

  /* 2. Ambient Soundscape (attempts autoplay + starts on first tap/scroll) */
  const musicBtn = document.getElementById("music-toggle");
  const bgAudio = document.getElementById("bg-music");
  if (musicBtn && bgAudio) {
    let userManuallyPaused = false;

    const setPlayingState = (playing) => {
      musicBtn.classList.toggle("is-playing", playing);
      musicBtn.setAttribute("aria-pressed", String(playing));
      musicBtn.setAttribute("aria-label", playing ? "Pause wedding music" : "Play wedding music");
    };

    const removeFirstInteractionListeners = () => {
      ["click", "touchstart", "scroll", "keydown"].forEach((evt) =>
        window.removeEventListener(evt, tryPlay, { capture: true })
      );
    };

    const tryPlay = () => {
      if (userManuallyPaused || !bgAudio.paused) return;
      bgAudio.play().then(() => {
        setPlayingState(true);
        removeFirstInteractionListeners();
      }).catch(() => {
        /* Browser blocked autoplay; will retry on first user interaction */
      });
    };

    // Attempt to play immediately on page load
    tryPlay();

    // If blocked by the browser, start on the guest's very first tap/scroll
    ["click", "touchstart", "scroll", "keydown"].forEach((evt) =>
      window.addEventListener(evt, tryPlay, { capture: true, passive: true })
    );

    // Keep the top-right toggle button working as usual
    musicBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      if (bgAudio.paused) {
        userManuallyPaused = false;
        bgAudio.play().then(() => {
          setPlayingState(true);
          removeFirstInteractionListeners();
        }).catch(() => {});
      } else {
        userManuallyPaused = true;
        bgAudio.pause();
        setPlayingState(false);
      }
    });
  }

  /* 3. Gallery Progress Dots */
  const carousel = document.getElementById("gallery-carousel");
  const dotsWrap = document.getElementById("gallery-dots");
  const slides = carousel ? [...carousel.querySelectorAll(".gallery-slide")] : [];
  if (carousel && dotsWrap && slides.length) {
    slides.forEach((slide, idx) => {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "gallery-dot" + (idx === 0 ? " is-active" : "");
      dot.setAttribute("aria-label", `Go to slide ${idx + 1}`);
      dot.addEventListener("click", () => {
        slide.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
      });
      dotsWrap.appendChild(dot);
    });
    const dots = [...dotsWrap.querySelectorAll(".gallery-dot")];
    let scrollTimer;
    carousel.addEventListener("scroll", () => {
      clearTimeout(scrollTimer);
      scrollTimer = setTimeout(() => {
        const center = carousel.scrollLeft + carousel.clientWidth / 2;
        let closestIdx = 0;
        let closestDist = Infinity;
        slides.forEach((s, i) => {
          const sCenter = s.offsetLeft + s.offsetWidth / 2;
          const dist = Math.abs(center - sCenter);
          if (dist < closestDist) { closestDist = dist; closestIdx = i; }
        });
        dots.forEach((d, i) => d.classList.toggle("is-active", i === closestIdx));
      }, 60);
    }, { passive: true });
  }
})();
