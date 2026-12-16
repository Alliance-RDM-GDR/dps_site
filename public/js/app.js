
document.addEventListener("DOMContentLoaded", () => {

  // Mark the current page in the primary navigation.
  const currentPath = window.location.pathname.replace(/\/$/, "") || "/";

  document.querySelectorAll(".site-nav .nav-link").forEach((link) => {
    const linkPath = new URL(link.href).pathname.replace(/\/$/, "") || "/";

    if (
      linkPath === currentPath ||
      (linkPath !== "/" && currentPath.startsWith(linkPath + "/"))
    ) {
      link.setAttribute("aria-current", "page");
    }
  });


  // Resource search and category filters.
  const search = document.querySelector("#resourceSearch");
  const filters = [
    ...document.querySelectorAll(".resource-filter-list input[type='checkbox']")
  ];
  const cards = [...document.querySelectorAll(".resource-item")];
  const noResults = document.querySelector(".resource-no-results");

  if (search && cards.length) {
    const applyFilters = () => {
      const term = search.value.trim().toLowerCase();

      const selected = filters
        .filter((item) => item.checked)
        .map((item) => item.value);

      const allSelected =
        selected.length === 0 || selected.includes("all");

      let visible = 0;

      cards.forEach((card) => {
        const textMatch = card.textContent.toLowerCase().includes(term);
        const categories = (card.dataset.category || "").split(/\s+/);

        const categoryMatch =
          allSelected ||
          selected.some((value) => categories.includes(value));

        const show = textMatch && categoryMatch;

        card.hidden = !show;

        if (show) visible++;
      });

      if (noResults) {
        noResults.hidden = visible > 0;
      }
    };

    search.addEventListener("input", applyFilters);

    filters.forEach((filter) => {
      filter.addEventListener("change", () => {

        if (filter.value === "all" && filter.checked) {
          filters
            .filter((item) => item.value !== "all")
            .forEach((item) => item.checked = false);

        } else if (filter.value !== "all" && filter.checked) {
          const all = filters.find((item) => item.value === "all");

          if (all) all.checked = false;
        }

        if (!filters.some((item) => item.checked)) {
          const all = filters.find((item) => item.value === "all");

          if (all) all.checked = true;
        }

        applyFilters();
      });
    });

    applyFilters();
  }


  // News search and category filtering.
  const newsSearch = document.querySelector("#newsSearch");
  const newsCategory = document.querySelector("#newsCategory");
  const newsCards = [
    ...document.querySelectorAll("#newsGrid .news-card")
  ];
  const newsNoResults = document.querySelector("#newsNoResults");
  const newsResultCount = document.querySelector("#newsResultCount");

  if (newsSearch && newsCategory && newsCards.length) {

    const filterNews = () => {
      const term = newsSearch.value.trim().toLowerCase();
      const category = newsCategory.value;

      let visible = 0;

      newsCards.forEach((card) => {
        const matchesText = card.textContent
          .toLowerCase()
          .includes(term);

        const matchesCategory =
          category === "all" ||
          card.dataset.category === category;

        const show = matchesText && matchesCategory;

        card.hidden = !show;

        if (show) visible++;
      });

      if (newsNoResults) {
        newsNoResults.hidden = visible > 0;
      }

      if (newsResultCount) {
        newsResultCount.textContent =
          `${visible} ${visible === 1 ? "item" : "items"}`;
      }
    };

    newsSearch.addEventListener("input", filterNews);
    newsCategory.addEventListener("change", filterNews);

    filterNews();
  }

});
