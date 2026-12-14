"use strict";
(() => {
  const grid = document.getElementById("aiPricingGrid");
  const control = document.getElementById("aiPricingCurrencyControl");
  if (!grid || !control) return;

  const currencies = ["PKR", "USD"];
  const buttons = Array.from(control.querySelectorAll("button[data-ai-currency]"));
  const prices = Array.from(grid.querySelectorAll("[data-ai-price]"));
  const quoteLinks = Array.from(grid.querySelectorAll("a[data-ai-package-quote]"));
  const liveStatus = document.getElementById("aiPricingAnnouncement");
  let selected = null;

  function showCurrency(currency, announce = false) {
    if (!currencies.includes(currency) || selected === currency) return;
    prices.forEach(price => {
      price.hidden = price.dataset.aiPrice !== currency;
    });
    buttons.forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.aiCurrency === currency));
    });
    quoteLinks.forEach(link => {
      const url = new URL(link.getAttribute("href"), window.location.href);
      url.searchParams.set("currency", currency);
      link.setAttribute("href", url.pathname + url.search + url.hash);
    });
    selected = currency;
    if (announce && liveStatus) liveStatus.textContent = "Showing " + currency + " starting rates for all three AI Automation packages.";
  }

  if (buttons.length === 2 && prices.length === 6 && quoteLinks.length === 3) {
    buttons.forEach(button => button.addEventListener("click", () => showCurrency(button.dataset.aiCurrency, true)));
    showCurrency("PKR");
    control.hidden = false;
  }
})();
