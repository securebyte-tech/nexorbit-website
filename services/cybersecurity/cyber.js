"use strict";
(() => {
  const root = document.getElementById("service-demo");
  if (!root) return;

  // Use original, bundled visuals if a remote service photo fails or is blocked.
  document.querySelectorAll(".cyber-solution-media img[data-cyber-fallback]").forEach(image => {
    const fallback = () => {
      if (image.dataset.fallbackLoaded === "true") return;
      image.dataset.fallbackLoaded = "true";
      image.src = image.dataset.cyberFallback;
    };
    image.addEventListener("error", fallback);
    if (image.complete && image.naturalWidth === 0) fallback();
  });

  const tabs = Array.from(root.querySelectorAll('[role="tab"][data-cyber-tab]'));
  const panels = Array.from(root.querySelectorAll('[role="tabpanel"][data-cyber-panel]'));

  function switchTab(name, focus = false) {
    const selected = tabs.find(tab => tab.dataset.cyberTab === name);
    if (!selected) return;
    tabs.forEach(tab => {
      const active = tab === selected;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    panels.forEach(panel => { panel.hidden = panel.dataset.cyberPanel !== name; });
    if (name !== "password") {
      const example = document.getElementById("cyberExamplePassword");
      const toggle = document.getElementById("cyberPasswordToggle");
      if (example && toggle) {
        example.type = "password";
        toggle.textContent = "Show";
        toggle.setAttribute("aria-pressed", "false");
        toggle.setAttribute("aria-label", "Show example password");
      }
    }
    if (focus) selected.focus();
  }

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => switchTab(tab.dataset.cyberTab));
    tab.addEventListener("keydown", event => {
      if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 :
        (index + (event.key === "ArrowLeft" ? -1 : 1) + tabs.length) % tabs.length;
      switchTab(tabs[next].dataset.cyberTab, true);
    });
  });

  const checklist = document.getElementById("securityChecklist");
  const checkProgress = document.getElementById("securityProgress");
  const checkResult = document.getElementById("securityResult");
  function updateChecklist() {
    const number = checklist.querySelectorAll('input[type="checkbox"]:checked').length;
    checkProgress.value = number;
    document.getElementById("cyberControlCount").textContent = number + " / 5";
    checkResult.textContent = number + " of 5 controls selected. Not a security rating.";
  }
  checklist.addEventListener("change", updateChecklist);
  document.getElementById("cyberChecklistReset").addEventListener("click", () => {
    checklist.querySelectorAll('input[type="checkbox"]').forEach(input => { input.checked = false; });
    updateChecklist();
  });

  // Values remain only in the password input; never submit, persist, log or echo them.
  const pwd = document.getElementById("cyberExamplePassword");
  const pwdToggle = document.getElementById("cyberPasswordToggle");
  function setPasswordVisibility(visible) {
    pwd.type = visible ? "text" : "password";
    pwdToggle.textContent = visible ? "Hide" : "Show";
    pwdToggle.setAttribute("aria-pressed", String(visible));
    pwdToggle.setAttribute("aria-label", visible ? "Hide example password" : "Show example password");
  }
  pwdToggle.addEventListener("click", () => {
    setPasswordVisibility(pwd.type === "password");
    pwd.focus();
  });
  const pwdMeter = document.getElementById("cyberPasswordProgress");
  const pwdResult = document.getElementById("cyberPasswordResult");

  function updatePasswordExample() {
    const value = pwd.value;
    if (!value) {
      pwdMeter.value = 0;
      pwdResult.textContent = "Choose a sample or type a made-up example.";
      return;
    }
    const variety = [/[a-z]/.test(value), /[A-Z]/.test(value),
      /[0-9]/.test(value), /[^A-Za-z0-9]/.test(value)].filter(Boolean).length;
    const common = /(password|1234|qwerty|letmein|admin|welcome)/i.test(value) ||
      /(.)\1{3,}/.test(value);
    const score = Number(value.length >= 12) + Number(value.length >= 16) +
      Number(variety >= 3) + Number(!common);
    pwdMeter.value = score;
    const feedback = value.length < 12 ? "Use a longer, unique passphrase." :
      common ? "Avoid predictable or repeated patterns." :
      value.length < 16 ? "A longer passphrase provides a larger margin." :
      "This example meets several basic checks.";
    pwdResult.textContent = score + " of 4 illustrative checks met. " + feedback +
      " This is not a guarantee of security.";
  }

  pwd.addEventListener("input", updatePasswordExample);
  root.querySelectorAll("button[data-cyber-sample]").forEach(button => {
    button.addEventListener("click", () => {
      pwd.value = button.dataset.cyberSample === "short" ? "hello123" :
        "river-blue-lantern-forest-72";
      setPasswordVisibility(true);
      updatePasswordExample();
    });
  });
  document.getElementById("cyberPasswordClear").addEventListener("click", () => {
    pwd.value = "";
    setPasswordVisibility(false);
    updatePasswordExample();
    pwd.focus();
  });

  // Fictional messages with plain text; no hyperlinks, downloads or submissions.
  const messages = [
    {
      subject: "Account verification needed immediately",
      sender: "Account Notice <notice@example.invalid>",
      body: "Your account will be locked shortly. Open the attached sign-in link and enter your password to keep access.",
      explanation: "Urgency and a request for credentials are warning signs. Visit your usual bookmarked website or call verified support instead."
    },
    {
      subject: "New payment details — urgent request",
      sender: "Billing Team <billing@example.invalid>",
      body: "Please send today's payment to a new bank account immediately. Do not call; the manager is in a meeting.",
      explanation: "A sudden account change and pressure not to confirm are red flags. Call a verified finance contact using a known number."
    },
    {
      subject: "Unexpected confidential report",
      sender: "Document Notice <files@example.invalid>",
      body: "An important confidential report is attached. Open the unexpected attachment and enable editing features right away.",
      explanation: "Unexpected attachments and instructions to enable special features can be dangerous. Check independently before opening anything."
    }
  ];
  let messageIndex = 0;
  const phishFeedback = document.getElementById("cyberPhishFeedback");
  const nextButton = document.getElementById("cyberPhishNext");

  function renderMessage() {
    const item = messages[messageIndex];
    document.getElementById("cyberPhishCount").textContent =
      (messageIndex + 1) + " of " + messages.length;
    document.getElementById("cyberPhishSubject").textContent = item.subject;
    document.getElementById("cyberPhishSender").textContent = item.sender;
    document.getElementById("cyberPhishBody").textContent = item.body;
    phishFeedback.removeAttribute("data-result");
    phishFeedback.textContent = "Choose the safer response to see an explanation.";
    nextButton.textContent = messageIndex === messages.length - 1 ?
      "Start again ↗" : "Next example ↗";
  }

  root.querySelectorAll("button[data-cyber-phish-choice]").forEach(button => {
    button.addEventListener("click", () => {
      const safe = button.dataset.cyberPhishChoice === "safe";
      phishFeedback.dataset.result = safe ? "safe" : "unsafe";
      phishFeedback.textContent = (safe ? "Safer choice. " : "Potentially risky. ") +
        messages[messageIndex].explanation;
    });
  });

  nextButton.addEventListener("click", () => {
    messageIndex = (messageIndex + 1) % messages.length;
    renderMessage();
  });

  updateChecklist();
  updatePasswordExample();
  renderMessage();
})();
