"use strict";
(() => {
 const root = document.getElementById("service-demo");
 if (!root) return;
 const tabs = [...root.querySelectorAll('[role="tab"][data-view]')];
 const panels = [...root.querySelectorAll('[role="tabpanel"][data-panel]')];
 function select(view, focus = false) {
  const current = tabs.find(tab => tab.dataset.view === view);
  if (!current) return;
  for (const tab of tabs) { const active = tab === current; tab.setAttribute("aria-selected", String(active)); tab.tabIndex = active ? 0 : -1; }
  for (const panel of panels) panel.hidden = panel.dataset.panel !== view;
  if (focus) current.focus();
 }
 tabs.forEach((tab,index) => {
  tab.addEventListener("click", () => select(tab.dataset.view));
  tab.addEventListener("keydown", event => {
   if (!["ArrowRight","ArrowLeft","Home","End"].includes(event.key)) return;
   event.preventDefault();
   const next = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : (index + (event.key === "ArrowLeft" ? -1 : 1) + tabs.length) % tabs.length;
   select(tabs[next].dataset.view, true);
  });
 });
 document.getElementById("swOpenInventory").addEventListener("click", () => select("inventory", true));
 const table = document.getElementById("swRows");
 const rows = [...table.querySelectorAll("tr[data-count]")];
 const search = document.getElementById("swSearch");
 const filter = document.getElementById("swFilter");
 function recalc() {
  const query = search.value.trim().toLowerCase();
  let count = 0, shownUnits = 0, total = 0, low = 0;
  for (const row of rows) {
   const units = Number(row.dataset.count);
   const status = units <= 5 ? "low" : "ok";
   const visible = row.dataset.product.toLowerCase().includes(query) && (filter.value === "all" || status === filter.value);
   row.hidden = !visible;
   row.querySelector(".sw-count").textContent = String(units);
   const cell = row.querySelector(".sw-status"); cell.textContent = status === "low" ? "Low stock" : "In stock"; cell.className = "sw-status " + (status === "low" ? "sw-status-low" : "sw-status-ok");
   row.querySelector('[data-step="-1"]').disabled = units === 0;
   total += units;
   if (status === "low") low += 1;
   if (visible) { count += 1; shownUnits += units; }
  }
  document.getElementById("swSummary").textContent = count + (count === 1 ? " item" : " items") + " · " + shownUnits + " units";
  document.getElementById("swProducts").textContent = String(rows.length);
  document.getElementById("swUnits").textContent = String(total);
  document.getElementById("swLow").textContent = String(low);
 }
 search.addEventListener("input", recalc);
 filter.addEventListener("change", recalc);
 table.addEventListener("click", event => {
  const button = event.target.closest("button[data-step]");
  if (!button || !table.contains(button)) return;
  const row = button.closest("tr[data-count]");
  if (!row) return;
  const next = Number(row.dataset.count) + Number(button.dataset.step);
  row.dataset.count = String(Math.max(0, Math.min(9999,next)));
  recalc();
 });
 document.getElementById("swReset").addEventListener("click", () => {
  for (const row of rows) row.dataset.count = row.dataset.start;
  search.value = ""; filter.value = "all"; recalc();
 });
 recalc();
 const scenarios = {
  stock:["Receive sample low-stock event","Validate against the five-unit threshold","Prepare a restock suggestion","Pause for staff review; do not order automatically"],
  lead:["Receive sample client inquiry","Check required project details","Prepare scope questions","Send draft to a person for review"],
  support:["Receive sample help request","Classify technical symptoms","Prepare safe troubleshooting suggestions","Ask support staff to review next steps"]
 };
 document.getElementById("swRunFlow").addEventListener("click", () => {
  const value = document.getElementById("swFlowType").value;
  if (!Object.hasOwn(scenarios,value)) return;
  const ol = document.getElementById("swFlowSteps");
  ol.replaceChildren(...scenarios[value].map(step => { const li=document.createElement("li");li.textContent=step;return li; }));
  document.getElementById("swFlowStatus").textContent = "Simulation complete: four example steps. No real actions were performed.";
 });
})();