export function initMobileMenu(): void {
  const toggleBtn = document.querySelector<HTMLButtonElement>("[data-menu-toggle]");
  const drawer = document.querySelector<HTMLElement>("[data-menu-drawer]");
  if (!toggleBtn || !drawer) return;

  const openIcon = toggleBtn.querySelector<HTMLElement>("[data-icon-open]");
  const closeIcon = toggleBtn.querySelector<HTMLElement>("[data-icon-close]");

  const getFocusable = (): HTMLElement[] =>
    Array.from(
      drawer.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
      )
    );

  const setOpen = (isOpen: boolean, restoreFocus = false): void => {
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    toggleBtn.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    drawer.hidden = !isOpen;
    drawer.dataset.open = String(isOpen);

    if (openIcon && closeIcon) {
      openIcon.hidden = isOpen;
      closeIcon.hidden = !isOpen;
    }

    if (isOpen) {
      const firstLink = getFocusable()[0];
      firstLink?.focus();
    } else if (restoreFocus) {
      toggleBtn.focus();
    }
  };

  toggleBtn.addEventListener("click", () => {
    const currentlyOpen = toggleBtn.getAttribute("aria-expanded") === "true";
    setOpen(!currentlyOpen, false);
  });

  drawer.addEventListener("click", (event) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest("a")) {
      setOpen(false, false);
    }
  });

  document.addEventListener("keydown", (event) => {
    const isOpen = toggleBtn.getAttribute("aria-expanded") === "true";
    if (!isOpen) return;

    if (event.key === "Escape") {
      event.preventDefault();
      setOpen(false, true);
      return;
    }

    if (event.key === "Tab") {
      const focusable = [toggleBtn, ...getFocusable()];
      if (focusable.length === 0) return;
      const first = focusable[0]!;
      const last = focusable[focusable.length - 1]!;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  const mediaQuery = window.matchMedia("(min-width: 768px)");
  mediaQuery.addEventListener("change", (event) => {
    if (event.matches && toggleBtn.getAttribute("aria-expanded") === "true") {
      setOpen(false, false);
    }
  });
}

initMobileMenu();
