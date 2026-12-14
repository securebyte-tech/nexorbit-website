"use strict";
(() => {
  const root = document.getElementById("service-demo");
  if (!root) return;
  const tabs = Array.from(root.querySelectorAll('[role="tab"][data-ai-tab]'));
  const panels = Array.from(root.querySelectorAll('[role="tabpanel"][data-ai-panel]'));
  const selectTab = (value, focus = false) => {
    const current = tabs.find(tab => tab.dataset.aiTab === value);
    if (!current) return;
    tabs.forEach(tab => {
      const active = tab === current;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    panels.forEach(panel => { panel.hidden = panel.dataset.aiPanel !== value; });
    if (focus) current.focus();
  };
  tabs.forEach((tab, i) => {
    tab.addEventListener("click", () => selectTab(tab.dataset.aiTab));
    tab.addEventListener("keydown", event => {
      if (!["ArrowLeft","ArrowRight","Home","End"].includes(event.key)) return;
      event.preventDefault();
      const next = event.key === "Home" ? 0 : event.key === "End" ? tabs.length - 1 : (i + (event.key === "ArrowLeft" ? -1 : 1) + tabs.length) % tabs.length;
      selectTab(tabs[next].dataset.aiTab, true);
    });
  });

  const chat = document.getElementById("aiChatMessages");
  const responses = {
    quote: {
      question:"How do I request a project quote?",
      reply:"A suitable team member would ask about your goals, preferred features, budget and timeline before preparing a written quotation."
    },
    booking: {
      question:"Can I book a consultation?",
      reply:"A booking link can offer available appointment slots. A person still confirms the project scope and next steps."
    },
    support: {
      question:"How do I ask for IT support?",
      reply:"The assistant could collect the issue category and prepare a draft for a human support specialist. It should not make changes without approval."
    }
  };
  const intro = "Hi! Choose a sample question below to see how a rule-based assistant might respond.";
  const makeMessage = (content, kind) => {
    const node = document.createElement("div");
    node.className = "ai-message ai-message-" + kind;
    const span = document.createElement("span");
    span.textContent = content;
    node.appendChild(span);
    return node;
  };
  const resetChat = () => { chat.replaceChildren(makeMessage(intro, "assistant")); };
  document.querySelectorAll("button[data-ai-chat]").forEach(button => {
    button.addEventListener("click", () => {
      const reply = responses[button.dataset.aiChat];
      if (!reply) return;
      if (chat.childElementCount >= 9) resetChat();
      chat.append(makeMessage(reply.question,"user"),makeMessage(reply.reply,"assistant"));
      chat.scrollTop = chat.scrollHeight;
    });
  });
  document.getElementById("aiChatReset")?.addEventListener("click", resetChat);

  const flowSteps = {
    web:["Receive a sample website inquiry","Classify as a website project","Prepare the site requirements checklist","Place the draft in a human review queue"],
    support:["Receive a sample technical issue","Classify as a support request","Prepare a short problem summary","Ask a specialist to check the suggested response"],
    automation:["Receive a sample automation idea","Identify current tools and the repetitive task","Prepare questions about data access and approvals","Route the proposed workflow for staff review"]
  };
  document.getElementById("aiRunFlow")?.addEventListener("click", () => {
    const kind = document.getElementById("aiFlowType").value;
    const priority = document.getElementById("aiFlowPriority").value;
    if (!Object.hasOwn(flowSteps,kind)||!["normal","priority"].includes(priority)) return;
    const result = document.getElementById("aiFlowResult");
    result.replaceChildren(...flowSteps[kind].map(step => {
      const li = document.createElement("li");
      li.textContent = step;
      return li;
    }));
    document.getElementById("aiFlowStatus").textContent = (priority === "priority" ? "Priority review suggested" : "Standard review suggested") + " — 4 simulated steps prepared. No real message was sent.";
  });

  const table = document.getElementById("aiDataRows");
  const rows = table ? Array.from(table.querySelectorAll("tr[data-record]")) : [];
  const search = document.getElementById("aiDataSearch");
  const filter = document.getElementById("aiDataFilter");
  const summary = document.getElementById("aiDataSummary");
  const initialInputs = new Map(rows.map(row => [row.dataset.record,row.querySelector(".ai-data-input").textContent]));
  function updateData() {
    const query = search.value.trim().toLowerCase();
    let ready=0,review=0,visible=0;
    for(const row of rows) {
      const status = row.dataset.status;
      if(status==="ready")ready++;else review++;
      const match=(filter.value==="all"||status===filter.value) && (row.dataset.record+" "+row.dataset.task).toLowerCase().includes(query);
      row.hidden=!match;
      if(match)visible++;
      row.querySelector(".ai-data-state").textContent=status==="ready"?"Ready":"Needs review";
    }
    summary.textContent=visible+" shown · "+ready+" ready · "+review+" need review";
  }
  search?.addEventListener("input",updateData);
  filter?.addEventListener("change",updateData);
  table?.addEventListener("click",event => {
    const button=event.target.closest("button[data-ai-correct]");
    if(!button||!table.contains(button))return;
    const row=button.closest("tr[data-record]");
    if(!row||row.dataset.status!=="review")return;
    row.dataset.status="ready";
    row.querySelector(".ai-data-input").textContent="Sample field supplied";
    const badge=document.createElement("span");
    badge.className="ai-ready-label";
    badge.textContent="Corrected";
    button.replaceWith(badge);
    updateData();
  });
  document.getElementById("aiDataReset")?.addEventListener("click",() => {
    rows.forEach(row => {
      const initial=row.dataset.initial;
      row.dataset.status=initial;
      row.querySelector(".ai-data-input").textContent=initialInputs.get(row.dataset.record);
      const cell=row.cells[4];
      if(initial==="review"){
        const button=document.createElement("button");
        button.type="button";
        button.dataset.aiCorrect="";
        button.textContent="Correct sample";
        cell.replaceChildren(button);
      }else{
        const label=document.createElement("span");
        label.className="ai-ready-label";
        label.textContent="Validated";
        cell.replaceChildren(label);
      }
    });
    search.value="";filter.value="all";
    updateData();
  });
  if(rows.length===4)updateData();
})();
