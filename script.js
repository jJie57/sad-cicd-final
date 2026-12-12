document.addEventListener("DOMContentLoaded", () => {
  const buttons = document.querySelectorAll(".filter-btn");
  const items = document.querySelectorAll(".schedule-item");

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      const selectedSession = button.getAttribute("data-session");

      buttons.forEach((btn) => btn.classList.remove("active"));
      button.classList.add("active");

      items.forEach((item) => {
        const itemSession = item.getAttribute("data-session");
        const shouldShow = selectedSession === "all" || itemSession === selectedSession;
        item.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  // Cat sticker with butterfly inside hero card
  const heroCard = document.querySelector(".hero-card");
  if (heroCard && !heroCard.querySelector(".cat-sticker-badge")) {
    const sticker = document.createElement("div");
    sticker.className = "cat-sticker-badge";
    sticker.setAttribute("aria-hidden", "true");
    sticker.innerHTML = `
      <svg viewBox="0 0 120 96" width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
        <g transform="translate(8, 18)">
          <path d="M12 24 L6 4 L24 14 Q36 10 48 14 L66 4 L60 24 Q68 38 62 52 Q54 64 36 64 Q18 64 10 52 Q4 38 12 24 Z"
                fill="#ffffff" stroke="#ec4899" stroke-width="4" stroke-linejoin="round" />
          <circle cx="26" cy="38" r="3.5" fill="#3a1929" />
          <circle cx="46" cy="38" r="3.5" fill="#3a1929" />
          <ellipse cx="19" cy="43" rx="4.5" ry="2.5" fill="#f9a8d4" />
          <ellipse cx="53" cy="43" rx="4.5" ry="2.5" fill="#f9a8d4" />
          <polygon points="36,42 32,46 40,46" fill="#f472b6" />
          <path d="M31 49 Q36 54 41 49" fill="none" stroke="#3a1929" stroke-width="2.5" stroke-linecap="round" />
        </g>
        <g transform="translate(76, 8)">
          <ellipse cx="10" cy="12" rx="8" ry="6" transform="rotate(-20 10 12)" fill="#f9a8d4" stroke="#db2777" stroke-width="2.5" />
          <ellipse cx="26" cy="12" rx="8" ry="6" transform="rotate(20 26 12)" fill="#f9a8d4" stroke="#db2777" stroke-width="2.5" />
          <ellipse cx="11" cy="21" rx="6.5" ry="5" transform="rotate(15 11 21)" fill="#fbcfe8" stroke="#db2777" stroke-width="2.5" />
          <ellipse cx="25" cy="21" rx="6.5" ry="5" transform="rotate(-15 25 21)" fill="#fbcfe8" stroke="#db2777" stroke-width="2.5" />
          <line x1="18" y1="8" x2="18" y2="26" stroke="#831843" stroke-width="2.5" stroke-linecap="round" />
        </g>
      </svg>
    `;
    heroCard.appendChild(sticker);
  }

  // PPT-style interactive slideshow mode
  const slidesData = [
    {
      kicker: "Slide 01 • Event Overview",
      title: "Annual Youth & Community Showcase 2026",
      text: "Official program guide, activity schedule, and venue reminders for participants, teams, and local attendees.",
      pills: [
        "Date: December 18, 2026",
        "Time: 8:00 AM – 6:00 PM",
        "Venue: Community Covered Court"
      ]
    },
    {
      kicker: "Slide 02 • About the Event",
      title: "Open Public Event Guide",
      text: "Helps attendees and participating groups stay updated on event timings, featured segments, and venue guidelines without sign-in.",
      pills: [
        "No Account Required",
        "Youth & Community Segments",
        "Clear Venue Reminders"
      ]
    },
    {
      kicker: "Slide 03 • Program Schedule",
      title: "Morning & Afternoon Lineup",
      text: "8:00 AM Assembly & Opening Program, 9:30 AM Cluster Games & Team Brackets, and 1:30 PM Community Showcase & Closing.",
      pills: [
        "8:00 AM • Opening Program",
        "9:30 AM • Cluster Games",
        "1:30 PM • Showcase & Closing"
      ]
    },
    {
      kicker: "Slide 04 • Highlights & Venue",
      title: "What to Expect & Reminders",
      text: "Enjoy inter-cluster sports, stage performances, and open seating while arriving 30 minutes early and following marshals.",
      pills: [
        "Arrive 30 Mins Early",
        "Open Spectator Seating",
        "Follow Event Marshals"
      ]
    }
  ];

  const heroActions = document.querySelector(".hero-card .btn-primary")?.parentElement;
  if (heroActions && !document.getElementById("openSlideshowBtn")) {
    const actionWrap = document.createElement("div");
    actionWrap.className = "hero-actions";
    const primaryLink = heroActions.querySelector(".btn-primary");
    if (primaryLink) {
      actionWrap.appendChild(primaryLink);
    }

    const slideBtn = document.createElement("button");
    slideBtn.type = "button";
    slideBtn.id = "openSlideshowBtn";
    slideBtn.className = "btn-secondary-pink";
    slideBtn.textContent = "Slideshow Mode";
    actionWrap.appendChild(slideBtn);
    heroActions.appendChild(actionWrap);
  }

  const overlay = document.createElement("div");
  overlay.className = "ppt-overlay";
  overlay.id = "pptOverlay";
  overlay.setAttribute("role", "dialog");
  overlay.setAttribute("aria-modal", "true");
  overlay.setAttribute("aria-label", "Event Slideshow");
  overlay.innerHTML = `
    <div class="ppt-stage">
      <div class="ppt-topbar">
        <span class="ppt-counter" id="pptCounter">1 / 4</span>
        <button type="button" class="ppt-close-btn" id="pptCloseBtn">Close Slides</button>
      </div>
      <div class="ppt-slide-body" id="pptSlideBody"></div>
      <div class="ppt-controls">
        <button type="button" class="filter-btn" id="pptPrevBtn">Prev</button>
        <div class="ppt-dots" id="pptDots"></div>
        <button type="button" class="btn-primary" id="pptNextBtn">Next Slide</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  const slideBody = document.getElementById("pptSlideBody");
  const counterEl = document.getElementById("pptCounter");
  const dotsEl = document.getElementById("pptDots");
  const openBtn = document.getElementById("openSlideshowBtn");
  const closeBtn = document.getElementById("pptCloseBtn");
  const prevBtn = document.getElementById("pptPrevBtn");
  const nextBtn = document.getElementById("pptNextBtn");

  let currentSlide = 0;

  function renderSlide(index, direction = "next") {
    currentSlide = (index + slidesData.length) % slidesData.length;
    const s = slidesData[currentSlide];

    slideBody.classList.remove("anim-next", "anim-prev");
    void slideBody.offsetWidth;
    slideBody.classList.add(direction === "prev" ? "anim-prev" : "anim-next");

    slideBody.innerHTML = `
      <span class="ppt-kicker">${s.kicker}</span>
      <h2 class="ppt-slide-title">${s.title}</h2>
      <p class="ppt-slide-text">${s.text}</p>
      <div class="ppt-pills">
        ${s.pills.map((p) => `<span class="ppt-pill">${p}</span>`).join("")}
      </div>
    `;

    counterEl.textContent = `${currentSlide + 1} / ${slidesData.length}`;
    dotsEl.querySelectorAll(".ppt-dot").forEach((dot, idx) => {
      dot.classList.toggle("active", idx === currentSlide);
    });
  }

  slidesData.forEach((_, idx) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "ppt-dot";
    dot.setAttribute("aria-label", `Go to slide ${idx + 1}`);
    dot.addEventListener("click", () => {
      const dir = idx < currentSlide ? "prev" : "next";
      renderSlide(idx, dir);
    });
    dotsEl.appendChild(dot);
  });

  function openSlideshow() {
    overlay.classList.add("is-open");
    renderSlide(0, "next");
  }

  function closeSlideshow() {
    overlay.classList.remove("is-open");
  }

  openBtn?.addEventListener("click", openSlideshow);
  closeBtn.addEventListener("click", closeSlideshow);
  prevBtn.addEventListener("click", () => renderSlide(currentSlide - 1, "prev"));
  nextBtn.addEventListener("click", () => renderSlide(currentSlide + 1, "next"));

  overlay.addEventListener("click", (e) => {
    if (e.target === overlay) {
      closeSlideshow();
    }
  });

  document.addEventListener("keydown", (e) => {
    if (!overlay.classList.contains("is-open")) return;
    if (e.key === "ArrowRight") renderSlide(currentSlide + 1, "next");
    if (e.key === "ArrowLeft") renderSlide(currentSlide - 1, "prev");
    if (e.key === "Escape") closeSlideshow();
  });
});