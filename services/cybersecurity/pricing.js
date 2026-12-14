"use strict";
(() => {
  const grid = document.getElementById("cyberPricingGrid");
  const control = document.getElementById("cyberPricingCurrencyControl");
  if (!grid || !control) return;

  const currencies = ["PKR", "USD"];
  const buttons = Array.from(control.querySelectorAll("button[data-cyber-currency]"));
  const prices = Array.from(grid.querySelectorAll("[data-cyber-price]"));
  const quoteLinks = Array.from(grid.querySelectorAll("a[data-cyber-package-quote]"));
  const status = document.getElementById("cyberPricingAnnouncement");
  let selected = null;

  function showCurrency(currency, announce = false) {
    if (!currencies.includes(currency) || selected === currency) return;
    prices.forEach(price => { price.hidden = price.dataset.cyberPrice !== currency; });
    buttons.forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.cyberCurrency === currency));
    });
    quoteLinks.forEach(link => {
      const url = new URL(link.getAttribute("href"), window.location.href);
      url.searchParams.set("currency", currency);
      link.setAttribute("href", url.pathname + url.search + url.hash);
    });
    selected = currency;
    if (announce && status) {
      status.textContent = "Showing " + currency + " starting rates for all three Cybersecurity packages.";
    }
  }

  if (buttons.length === 2 && prices.length === 6 && quoteLinks.length === 3) {
    buttons.forEach(button => button.addEventListener("click", () => showCurrency(button.dataset.cyberCurrency, true)));
    showCurrency("PKR");
    control.hidden = false;
  }
})();
