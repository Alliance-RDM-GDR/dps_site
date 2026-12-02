document.addEventListener("DOMContentLoaded", () => {
  const currentPath = window.location.pathname.replace(/\/$/, "") || "/";
  document.querySelectorAll(".site-nav .nav-link").forEach((link) => {
    const linkPath = new URL(link.href).pathname.replace(/\/$/, "") || "/";
    if (linkPath === currentPath || (linkPath !== "/" && currentPath.startsWith(linkPath + "/"))) {
      link.setAttribute("aria-current", "page");
    }
  });

  const search = document.querySelector("#resourceSearch");
  const filters = [...document.querySelectorAll(".resource-filter-list input[type='checkbox']")];
  const cards = [...document.querySelectorAll(".resource-item")];
  const noResults = document.querySelector(".resource-no-results");

  if (search && cards.length) {
    const applyFilters = () => {
      const term = search.value.trim().toLowerCase();
      const selected = filters.filter((item) => item.checked).map((item) => item.value);
      const allSelected = selected.length === 0 || selected.includes("all");
      let visible = 0;
      cards.forEach((card) => {
        const textMatch = card.textContent.toLowerCase().includes(term);
        const categories = (card.dataset.category || "").split(/\s+/);
        const categoryMatch = allSelected || selected.some((value) => categories.includes(value));
        const show = textMatch && categoryMatch;
        card.hidden = !show;
        if (show) visible++;
      });
      if (noResults) noResults.hidden = visible > 0;
    };
    search.addEventListener("input", applyFilters);
    filters.forEach((filter) => filter.addEventListener("change", () => {
      if (filter.value === "all" && filter.checked) {
        filters.filter((item) => item.value !== "all").forEach((item) => item.checked = false);
      } else if (filter.value !== "all" && filter.checked) {
        const all = filters.find((item) => item.value === "all");
        if (all) all.checked = false;
      }
      if (!filters.some((item) => item.checked)) {
        const all = filters.find((item) => item.value === "all");
        if (all) all.checked = true;
      }
      applyFilters();
    }));
    applyFilters();
  }
});
