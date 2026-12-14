"use strict";

(() => {
  const byId = id => document.getElementById(id);
  const pricingGrid = byId("graphicPricingGrid");
  const currencyControl = byId("graphicCurrencyControl");
  if (pricingGrid && currencyControl) {
    const currencies = ["PKR", "USD"];
    const buttons = Array.from(currencyControl.querySelectorAll("button[data-pricing-currency]"));
    const prices = Array.from(pricingGrid.querySelectorAll("[data-price-currency]"));
    const quoteLinks = Array.from(pricingGrid.querySelectorAll("a[data-package-quote]"));
    const status = byId("graphicCurrencyStatus");
    let selectedCurrency = null;

    function setPricingCurrency(currency, announce = false) {
      if (!currencies.includes(currency) || currency === selectedCurrency) return;
      prices.forEach(price => {
        price.hidden = price.dataset.priceCurrency !== currency;
      });
      buttons.forEach(button => {
        button.setAttribute("aria-pressed", String(button.dataset.pricingCurrency === currency));
      });
      quoteLinks.forEach(link => {
        const url = new URL(link.getAttribute("href"), window.location.href);
        url.searchParams.set("currency", currency);
        link.setAttribute("href", `${url.pathname}${url.search}${url.hash}`);
      });
      selectedCurrency = currency;
      if (announce && status) status.textContent = `Showing ${currency} starting rates for all three packages.`;
    }

    if (buttons.length === currencies.length && prices.length && quoteLinks.length) {
      buttons.forEach(button => {
        button.addEventListener("click", () => setPricingCurrency(button.dataset.pricingCurrency, true));
      });
      setPricingCurrency("PKR");
      currencyControl.hidden = false;
    }
  }

  const categoryLabels = {
    identity: "Logo Design & Brand Identity",
    social: "Social Media Design",
    advertising: "Advertising & Ad Creatives",
    stationery: "Business Stationery",
    print: "Print Design",
    content: "YouTube & Content Graphics",
    packaging: "Packaging & Label Design",
    photo: "Photo Editing & Image Manipulation"
  };

  const grid = byId("designGrid");
  if (grid) {
    const cards = Array.from(grid.querySelectorAll(".design-card"));
    const filters = byId("designFilters");
    const filterButtons = filters ? Array.from(filters.querySelectorAll("button[data-design-filter]")) : [];
    const results = byId("designResults");
    const dialog = byId("designDialog");
    const image = byId("designDialogImage");
    const title = byId("designDialogTitle");
    const category = byId("designDialogCategory");
    const description = byId("designDialogDescription");
    const deliverables = byId("designDialogDeliverables");
    const quote = byId("designDialogQuote");
    const closeButton = byId("designDialogClose");
    const previousButton = byId("designDialogPrev");
    const nextButton = byId("designDialogNext");
    const position = byId("designDialogIndex");
    const imageStatus = byId("designDialogImageStatus");
    const hasDialog = Boolean(dialog && typeof dialog.showModal === "function" && image && title && category && description && deliverables && quote && closeButton && previousButton && nextButton && position);
    let selectedFilter = "all";
    let currentCard = null;
    let opener = null;
    let bodyWasLocked = false;
    let pointerStartedOutside = false;
    let previewSequence = 0;

    const visibleCards = () => cards.filter(card => !card.hidden);

    function updateResults() {
      if (!results) return;
      const count = visibleCards().length;
      const categoryName = categoryLabels[selectedFilter];
      results.textContent = `Showing ${count} concept ${count === 1 ? "project" : "projects"}${categoryName ? ` in ${categoryName}` : ""}.`;
    }

    function setFilter(value) {
      if (value !== "all" && !cards.some(card => card.dataset.category === value)) return;
      selectedFilter = value;
      cards.forEach(card => {
        card.hidden = value !== "all" && card.dataset.category !== value;
      });
      filterButtons.forEach(button => {
        const selected = button.dataset.designFilter === value;
        button.setAttribute("aria-pressed", String(selected));
        button.classList.toggle("is-active", selected);
      });
      updateResults();
      if (hasDialog && dialog.open && currentCard && currentCard.hidden) dialog.close();
    }

    filterButtons.forEach(button => {
      button.addEventListener("click", () => setFilter(button.dataset.designFilter));
    });
    setFilter("all");
    if (filters && cards.length && filterButtons.length) filters.hidden = false;

    if (hasDialog) {
      function sameOriginUrl(value) {
        try {
          const url = new URL(value, document.baseURI);
          return url.origin === window.location.origin && (url.protocol === "https:" || url.protocol === "http:") ? url : null;
        } catch {
          return null;
        }
      }

      function loadPreview(url) {
        const request = ++previewSequence;
        const pendingImage = new Image();
        image.hidden = true;
        image.removeAttribute("src");
        if (imageStatus) imageStatus.textContent = "Loading design preview…";
        const display = () => {
          if (request !== previewSequence) return;
          image.src = url;
          image.hidden = false;
          if (imageStatus) imageStatus.textContent = "";
        };
        pendingImage.addEventListener("load", display, { once: true });
        pendingImage.addEventListener("error", () => {
          if (request !== previewSequence) return;
          image.hidden = true;
          if (imageStatus) imageStatus.textContent = "The image could not load. You can still review the concept details or request a similar design.";
        }, { once: true });
        pendingImage.src = url;
        if (pendingImage.complete && pendingImage.naturalWidth > 0) display();
      }

      function showCard(card) {
        const imageUrl = sameOriginUrl(card.dataset.image || "");
        const quoteUrl = sameOriginUrl(card.dataset.quote || "");
        if (!imageUrl || !imageUrl.pathname.startsWith("/assets/graphic-design/") || !quoteUrl || quoteUrl.pathname !== "/" || quoteUrl.searchParams.get("service") !== "Graphic Design") return false;

        currentCard = card;
        title.textContent = card.dataset.title || "Design concept";
        category.textContent = categoryLabels[card.dataset.category] || "Graphic Design";
        description.textContent = card.dataset.description || "An illustrative concept project by NexOrbit.";
        deliverables.replaceChildren(...(card.dataset.deliverables || "").split("|").map(item => item.trim()).filter(Boolean).map(item => {
          const li = document.createElement("li");
          li.textContent = item;
          return li;
        }));
        quote.href = quoteUrl.href;
        image.alt = card.dataset.alt || `${title.textContent} concept design`;
        loadPreview(imageUrl.href);

        const visible = visibleCards();
        position.textContent = `${visible.indexOf(card) + 1} of ${visible.length}`;
        previousButton.disabled = visible.length < 2;
        nextButton.disabled = visible.length < 2;
        return true;
      }

      function openCard(card, trigger) {
        if (card.hidden) setFilter("all");
        if (!showCard(card)) return false;
        if (dialog.open) return true;
        try {
          dialog.showModal();
        } catch {
          previewSequence += 1;
          return false;
        }
        opener = trigger;
        bodyWasLocked = document.body.classList.contains("design-modal-open");
        document.body.classList.add("design-modal-open");
        closeButton.focus({ preventScroll: true });
        return true;
      }

      function moveCard(step) {
        const visible = visibleCards();
        if (!dialog.open || visible.length < 2) return;
        const index = visible.indexOf(currentCard);
        showCard(visible[(index + step + visible.length) % visible.length]);
      }

      document.querySelectorAll("a[data-open-design]").forEach(link => {
        link.addEventListener("click", event => {
          if (event.defaultPrevented || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
          const card = cards.find(item => item.dataset.project === link.dataset.openDesign);
          if (card && openCard(card, link)) event.preventDefault();
        });
      });

      closeButton.addEventListener("click", () => dialog.close());
      previousButton.addEventListener("click", () => moveCard(-1));
      nextButton.addEventListener("click", () => moveCard(1));
      dialog.addEventListener("keydown", event => {
        if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || event.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(event.target.tagName)) return;
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          moveCard(event.key === "ArrowLeft" ? -1 : 1);
        }
      });

      function isOutsideDialog(event) {
        const bounds = dialog.getBoundingClientRect();
        return event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom;
      }

      dialog.addEventListener("pointerdown", event => {
        pointerStartedOutside = event.target === dialog && isOutsideDialog(event);
      });
      dialog.addEventListener("pointercancel", () => {
        pointerStartedOutside = false;
      });
      dialog.addEventListener("click", event => {
        if (pointerStartedOutside && event.target === dialog && isOutsideDialog(event)) dialog.close();
        pointerStartedOutside = false;
      });
      dialog.addEventListener("close", () => {
        previewSequence += 1;
        if (!bodyWasLocked) document.body.classList.remove("design-modal-open");
        pointerStartedOutside = false;
        if (imageStatus) imageStatus.textContent = "";
        const canFocus = element => element && element.isConnected && !element.closest("[hidden]") && !element.disabled;
        const activeFilter = filterButtons.find(button => button.dataset.designFilter === selectedFilter);
        const firstVisibleLink = visibleCards()[0]?.querySelector("a[data-open-design]");
        const destination = [opener, activeFilter, firstVisibleLink].find(canFocus);
        if (destination) destination.focus({ preventScroll: true });
        opener = null;
      });
    }
  }

  const theme = byId("brandTheme");
  const brandPreview = byId("brandPreview");
  if (theme && brandPreview) {
    const directions = {
      natural: {
        label: "Natural / warm",
        description: "Warm neutrals, forest green and calm typography across the identity, stationery and social post.",
        ink: "#263E31",
        paper: "#F0E8D8",
        accent: "#B4C399",
        typography: "Editorial serif"
      },
      modern: {
        label: "Modern / monochrome",
        description: "Monochrome contrast, geometric typography and structured layouts across the same brand assets.",
        ink: "#181B20",
        paper: "#F4F5F7",
        accent: "#9AA7B5",
        typography: "Geometric sans"
      },
      bold: {
        label: "Bold / editorial",
        description: "Expressive typography, confident color and an editorial composition across the identity, stationery and social post.",
        ink: "#26213E",
        paper: "#FFE4A8",
        accent: "#FF775F",
        typography: "Expressive display"
      }
    };

    function updateBrandDirection() {
      if (!Object.hasOwn(directions, theme.value)) return false;
      const direction = directions[theme.value];
      brandPreview.dataset.theme = theme.value;
      const description = byId("brandDescription");
      const label = byId("brandDirectionLabel");
      const quote = byId("brandQuote");
      if (description) description.textContent = direction.description;
      if (label) label.textContent = direction.label;
      [
        ["brandPaletteInk", direction.ink],
        ["brandPalettePaper", direction.paper],
        ["brandPaletteAccent", direction.accent],
        ["brandTypography", direction.typography]
      ].forEach(([id, value]) => {
        const element = byId(id);
        if (element) element.textContent = value;
      });
      if (quote) {
        const params = new URLSearchParams({
          service: "Graphic Design",
          category: "Logo Design & Brand Identity",
          project: `urbannest-${theme.value}`
        });
        quote.setAttribute("href", `/?${params.toString()}#contact`);
      }
      return true;
    }

    theme.addEventListener("change", updateBrandDirection);
    if (updateBrandDirection()) theme.disabled = false;
  }
})();
