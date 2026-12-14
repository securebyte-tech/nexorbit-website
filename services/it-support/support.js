(() => {
  "use strict";
  const root = document.querySelector(".it-support-page");
  if (!root) return;
  const byId = id => document.getElementById(id);
  const steps = {
    slow: ["Save open documents and restart the computer when convenient.","Check Task Manager / Activity Monitor for unusually high CPU, RAM or disk usage.","Check free storage space and disable unnecessary startup applications.","If problems persist, record the symptoms and request a diagnosis."],
    wifi: ["Check airplane mode and confirm Wi-Fi is enabled.","Test another website and another device to isolate the issue.","Restart the affected device; restart the router only if you are authorized.","If other devices work, check the affected device's network settings."],
    app: ["Record the exact error message and software version.","Restart the app and check for a supported update.","Verify free storage and operating-system compatibility.","Do not uninstall an app containing important unsaved local data; seek guidance."],
    malware: ["Disconnect from suspicious links and avoid entering sensitive information.","Use an up-to-date, trusted built-in security scan.","Do not install unknown cleanup utilities or share passwords.","If you suspect account compromise, change passwords from a trusted device."],
    backup: ["Identify critical folders and current backup destinations.","Confirm that backup storage has enough free space.","Make a copy using a trusted backup tool and preserve the original files.","Test that a non-sensitive sample file can be restored."],
    setup: ["Identify the device and operating system version.","Verify software sources, licensing and system requirements.","Back up important settings before making major changes.","Install updates only from trusted vendors and test the setup."]
  };
  const issue = byId("supportIssue");
  const show = byId("showSupport");
  const result = byId("supportResult");
  if (issue && show && result) show.addEventListener("click", () => {
    const list = steps[issue.value] || steps.slow;
    result.replaceChildren(...list.map(message => {const li=document.createElement("li");li.textContent=message;return li;}));
  });
  const selectors = [...root.querySelectorAll("[data-support-currency]")];
  const prices = [...root.querySelectorAll("[data-support-pkr][data-support-usd]")];
  function setCurrency(currency) {
    selectors.forEach(el => el.setAttribute("aria-pressed",String(el.dataset.supportCurrency===currency)));
    prices.forEach(el => {
      const amount = currency==="USD" ? el.dataset.supportUsd : Number(el.dataset.supportPkr).toLocaleString("en-PK");
      el.textContent = currency==="USD" ? "From $"+amount : "From Rs. "+amount;
    });
  }
  selectors.forEach(el => el.addEventListener("click",()=>setCurrency(el.dataset.supportCurrency)));
  setCurrency("PKR");
  const form=byId("supportRequestForm");
  if(form) form.addEventListener("submit",e=>{
    e.preventDefault();
    if(!form.reportValidity()) return;
    const v=id=>byId(id).value.trim();
    const body=[
      "Hello NexOrbit, I would like to request IT Support.",
      "Name: "+v("supportName"),
      "Email: "+v("supportEmail"),
      "Device: "+v("supportDevice"),
      "Issue: "+v("supportRequestIssue"),
      "Preferred support mode: "+v("supportMode"),
      "Urgency: "+v("supportUrgency"),
      "Details: "+v("supportDetails")
    ].join("\n");
    window.location.href="mailto:contact@nexorbit.tech?subject="+encodeURIComponent("IT Support request")+"&body="+encodeURIComponent(body);
  });
})();
