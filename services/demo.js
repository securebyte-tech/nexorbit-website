"use strict";
(() => {
  const byId = id => document.getElementById(id);
  const setList = (id, items) => {
    const target = byId(id);
    target.replaceChildren(...items.map(text => {
      const item = document.createElement("li");
      item.textContent = text;
      return item;
    }));
  };
  const theme = byId("brandTheme");
  if (theme) {
    const descriptions = {
      natural: "Warm neutrals, organic tones and understated typography.",
      modern: "Monochrome contrast and a clean contemporary identity.",
      bold: "High-contrast editorial colors and expressive typography."
    };
    theme.addEventListener("change", () => {
      if (!Object.hasOwn(descriptions, theme.value)) return;
      byId("brandPreview").dataset.theme = theme.value;
      byId("brandDescription").textContent = descriptions[theme.value];
    });
  }
  const stock = byId("stockFilter");
  if (stock) {
    const rows = Array.from(byId("stockRows").querySelectorAll("tr"));
    stock.addEventListener("change", () => {
      let count = 0, units = 0;
      rows.forEach(row => {
        row.hidden = stock.value !== "all" && row.dataset.status !== stock.value;
        if (!row.hidden) { count += 1; units += Number(row.dataset.units); }
      });
      byId("stockSummary").textContent = count + " items · " + units + " units";
    });
  }
  const run = byId("runFlow");
  if (run) {
    const flows = {
      web: ["Receive sample website inquiry", "Classify as web development", "Prepare requirements checklist", "Route draft to human review"],
      support: ["Receive sample technical request", "Classify as IT support", "Prepare issue summary", "Route draft to support review"],
      other: ["Receive sample general inquiry", "Classify as general question", "Prepare clarification request", "Route draft to human review"]
    };
    run.addEventListener("click", () => {
      const choice = byId("flowType").value;
      if (Object.hasOwn(flows, choice)) setList("flowResult", flows[choice]);
    });
  }
  const checks = byId("securityChecklist");
  if (checks) {
    checks.addEventListener("change", () => {
      const count = checks.querySelectorAll("input:checked").length;
      byId("securityProgress").value = count;
      byId("securityResult").textContent = count + " of 5 controls selected. Not a security rating.";
    });
  }
  const support = byId("showSupport");
  if (support) {
    const steps = {
      slow: ["Save your work before troubleshooting.", "Review resource usage in Task Manager or equivalent.", "Close unnecessary applications and check available storage.", "If the issue persists, request a qualified review."],
      wifi: ["Confirm Wi-Fi is enabled and airplane mode is off.", "Check whether other devices can connect.", "Restart your device and, if authorized, the router.", "Contact your provider if multiple devices remain offline."],
      app: ["Save other work and restart the application.", "Check supported software updates and system requirements.", "Note the exact error message without sharing personal data.", "Request support if the problem continues."]
    };
    support.addEventListener("click", () => {
      const choice = byId("supportIssue").value;
      if (Object.hasOwn(steps, choice)) setList("supportResult", steps[choice]);
    });
  }
})();
