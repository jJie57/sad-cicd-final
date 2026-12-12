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
});