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
});