const filterButtons = document.querySelectorAll(".filter-btn");
const scheduleCards = document.querySelectorAll(".schedule-list .card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;

    filterButtons.forEach((btn) => btn.classList.remove("active"));
    button.classList.add("active");

    scheduleCards.forEach((card) => {
      const slot = card.dataset.slot;
      const matches = selectedFilter === "all" || slot === selectedFilter;
      card.classList.toggle("is-hidden", !matches);
    });
  });
});