"use strict";

(() => {
  const grid = document.getElementById("webdevPricingGrid");
  const control = document.getElementById("webdevCurrencyControl");
  if (!grid || !control) return;

  const currencies = ["PKR", "USD"];
  const buttons = Array.from(control.querySelectorAll("button[data-webdev-currency]"));
  const prices = Array.from(grid.querySelectorAll("[data-webdev-price]"));
  const quotes = Array.from(grid.querySelectorAll("a[data-webdev-package-quote]"));
  const status = document.getElementById("webdevCurrencyStatus");
  let selectedCurrency = null;

  function selectCurrency(currency, announce = false) {
    if (!currencies.includes(currency) || selectedCurrency === currency) return;
    prices.forEach(price => { price.hidden = price.dataset.webdevPrice !== currency; });
    buttons.forEach(button => {
      button.setAttribute("aria-pressed", String(button.dataset.webdevCurrency === currency));
    });
    quotes.forEach(link => {
      const url = new URL(link.getAttribute("href"), window.location.href);
      url.searchParams.set("currency", currency);
      link.setAttribute("href", `${url.pathname}${url.search}${url.hash}`);
    });
    selectedCurrency = currency;
    if (announce && status) status.textContent = `Showing ${currency} starting rates for all three Web Development packages.`;
  }

  if (buttons.length === currencies.length && prices.length === 6 && quotes.length === 3) {
    buttons.forEach(button => {
      button.addEventListener("click", () => selectCurrency(button.dataset.webdevCurrency, true));
    });
    selectCurrency("PKR");
    control.hidden = false;
  }
})();
