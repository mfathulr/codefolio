export function initWorkFilter(): void {
  const root = document.querySelector<HTMLElement>("[data-work-filter]");
  if (!root) return;

  const categoryButtons = Array.from(
    root.querySelectorAll<HTMLButtonElement>("[data-filter-category]")
  );
  const typeSelect = root.querySelector<HTMLSelectElement>("[data-filter-type]");
  const cards = Array.from(document.querySelectorAll<HTMLElement>("[data-project-grid] > article"));
  const statusEl = root.querySelector<HTMLElement>("[data-filter-status]");
  const emptyEl = document.querySelector<HTMLElement>("[data-filter-empty]");

  if (cards.length === 0) return;

  const params = new URLSearchParams(window.location.search);
  let activeCategory = params.get("category") || "All";
  let activeType = params.get("type") || "all";

  if (typeSelect) {
    typeSelect.value = activeType;
  }

  const applyFilter = (): void => {
    let visibleCount = 0;

    for (const card of cards) {
      const categories = (card.dataset.categories || "").split("|").filter(Boolean);
      const type = card.dataset.type || "";
      const matchesCategory = activeCategory === "All" || categories.includes(activeCategory);
      const matchesType = activeType === "all" || type === activeType;
      const visible = matchesCategory && matchesType;

      card.hidden = !visible;
      if (visible) visibleCount += 1;
    }

    for (const btn of categoryButtons) {
      const isSelected = btn.dataset.filterCategory === activeCategory;
      btn.setAttribute("aria-pressed", String(isSelected));
      btn.classList.toggle("is-active", isSelected);
    }

    if (statusEl) {
      statusEl.textContent = `Showing ${visibleCount} of ${cards.length} ${
        cards.length === 1 ? "project" : "projects"
      }`;
    }

    if (emptyEl) {
      emptyEl.hidden = visibleCount > 0;
    }

    const nextUrl = new URL(window.location.href);
    if (activeCategory === "All") nextUrl.searchParams.delete("category");
    else nextUrl.searchParams.set("category", activeCategory);

    if (activeType === "all") nextUrl.searchParams.delete("type");
    else nextUrl.searchParams.set("type", activeType);

    window.history.replaceState({}, "", nextUrl);
  };

  for (const btn of categoryButtons) {
    btn.addEventListener("click", () => {
      activeCategory = btn.dataset.filterCategory || "All";
      applyFilter();
    });
  }

  typeSelect?.addEventListener("change", () => {
    activeType = typeSelect.value || "all";
    applyFilter();
  });

  applyFilter();
}

initWorkFilter();
