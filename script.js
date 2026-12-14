document.getElementById("year").textContent = new Date().getFullYear();

    const menuToggle = document.getElementById("menuToggle");

    const navLinks = document.getElementById("navLinks");

    menuToggle.addEventListener("click", () => {

      const open = navLinks.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(open));

    });



    const inquiryForm = document.getElementById("inquiryForm");

    const brandIdentityCategory = "Logo Design & Brand Identity";
    const packageOptions = ["Starter", "Professional", "Enterprise"];
    const currencyOptions = ["PKR", "USD"];
    let packageServiceScope = "";
    let activeDesignReference = null;

    function clearDesignReference() {
      activeDesignReference = null;
      const field = document.getElementById("designReferenceField");
      const input = document.getElementById("designReference");
      if (field) field.hidden = true;
      if (input) {
        input.value = "";
        input.disabled = true;
      }
    }

    function getSelectedDesignReference() {
      if (!activeDesignReference) return "";
      const service = document.getElementById("projectService");
      const category = document.getElementById("serviceCategory");
      if (service.value !== "Graphic Design" || category.value !== activeDesignReference.category) {
        clearDesignReference();
        return "";
      }
      return activeDesignReference.label;
    }

    function syncPackagePreference() {
      const field = document.getElementById("projectPackageField");
      const select = document.getElementById("projectPackage");
      if (!field || !select) return;
      const service = document.getElementById("projectService").value;
      const category = document.getElementById("serviceCategory").value;
      const available = service === packageServiceScope &&
        (service !== "Graphic Design" || category === brandIdentityCategory);
      field.hidden = !available;
      select.disabled = !available;
      if (!available || !packageOptions.includes(select.value)) select.value = "";
    }

    function getSelectedPackage() {
      syncPackagePreference();
      const select = document.getElementById("projectPackage");
      return select && !select.disabled ? select.value : "";
    }

    function syncCurrencyPreference(clear = false) {
      const field = document.getElementById("projectCurrencyField");
      const select = document.getElementById("projectCurrency");
      if (!field || !select) return;
      const available = ["Graphic Design", "Web Development", "Software Development", "AI Automation", "Cybersecurity"].includes(document.getElementById("projectService").value);
      field.hidden = !available;
      select.disabled = !available;
      if (clear || !available || !currencyOptions.includes(select.value)) select.value = "";
    }

    function getPreferredCurrency() {
      syncCurrencyPreference();
      const select = document.getElementById("projectCurrency");
      return select && !select.disabled ? select.value : "";
    }

    function getInquiryMessage(forWhatsApp = false) {

      const name = document.getElementById("clientName").value.trim();

      const email = document.getElementById("clientEmail").value.trim();

      const service = document.getElementById("projectService").value;
      const category = document.getElementById("serviceCategory").value;
      const country = document.getElementById("clientCountry").value;
      const timeline = document.getElementById("projectTimeline").value;

      const details = document.getElementById("projectDetails").value.trim();
      const designReference = getSelectedDesignReference();
      const selectedPackage = getSelectedPackage();
      const preferredCurrency = getPreferredCurrency();

      const countryLabel = country === "International" ? "Foreigners" : country;
      const messageLines = [
        "Hello NexOrbit,",
        "",
        "I'd like to discuss a project.",
        "",
        `${forWhatsApp ? "*Name:*" : "Name:"} ${name}`,
        "",
        `${forWhatsApp ? "*Email:*" : "Email:"} ${email}`,
        `${forWhatsApp ? "*Country:*" : "Country:"} ${countryLabel}`,
        "",
        `${forWhatsApp ? "*Service:*" : "Service:"} ${service}`,
        ...(selectedPackage ? [`${forWhatsApp ? "*Package:*" : "Package:"} ${selectedPackage}`] : []),
        `${forWhatsApp ? "*Category:*" : "Category:"} ${category || "Not specified"}`,
        ...(designReference ? [`${forWhatsApp ? "*Design reference:*" : "Design reference:"} ${designReference}`] : []),
        ...(preferredCurrency ? [`${forWhatsApp ? "*Preferred currency:*" : "Preferred currency:"} ${preferredCurrency}`] : []),
        `${forWhatsApp ? "*Preferred timeline:*" : "Preferred timeline:"} ${timeline || "Flexible / not specified"}`,
        "",
        forWhatsApp ? "*Project details:*" : "Project details:",
        "",
        details
      ];
      return messageLines.join("\n");

    }

    document.getElementById("emailSubmit").addEventListener("click", (event) => {

      event.preventDefault();

      if (!inquiryForm.reportValidity()) return;

      const subject = encodeURIComponent("NexOrbit Project Inquiry");

      const body = encodeURIComponent(getInquiryMessage());

      window.location.href = `mailto:contact@nexorbit.tech?subject=${subject}&body=${body}`;

    });

    document.getElementById("whatsappSubmit").addEventListener("click", () => {

      if (!inquiryForm.reportValidity()) return;

      const message = encodeURIComponent(getInquiryMessage(true));

      window.open(`https://wa.me/923390102726?text=${message}`, "_blank", "noopener,noreferrer");

    });

    
    const projectService = document.getElementById("projectService");

    const serviceCategoryField = document.getElementById("serviceCategoryField");

    const serviceCategory = document.getElementById("serviceCategory");

    const serviceCategoryPreview = document.getElementById("serviceCategoryPreview");

    // If a remote image URL is unavailable, show a locally embedded illustration instead of a broken image.

    function categoryFallbackSvg(label) {

      const isPackaging = /packaging|label/i.test(label);

      const isLogo = /logo|brand identity/i.test(label);

      const title = isPackaging ? 'PACKAGING DESIGN' : isLogo ? 'BRAND IDENTITY' : String(label).toUpperCase().slice(0, 26);

      const artwork = isPackaging

        ? `<rect x="145" y="65" width="145" height="160" rx="10" fill="#f3e9d6" stroke="#11c8f2" stroke-width="3"/><path d="M145 95 L215 50 L290 95" fill="#d6c8ae" stroke="#11c8f2" stroke-width="3"/><rect x="166" y="125" width="103" height="62" rx="7" fill="#0c2340"/><text x="217" y="151" font-size="12" fill="#ffffff" text-anchor="middle" font-weight="700">NEXORBIT</text><text x="217" y="169" font-size="9" fill="#11c8f2" text-anchor="middle">PRODUCT LABEL</text>`

        : isLogo

        ? `<circle cx="215" cy="130" r="65" fill="#0b2844" stroke="#11c8f2" stroke-width="3"/><path d="M182 145 L212 83 L246 145 L226 145 L212 119 L201 145 Z" fill="#11c8f2"/><text x="215" y="222" font-size="20" fill="#ffffff" text-anchor="middle" font-weight="800">NEXORBIT</text><text x="215" y="244" font-size="10" fill="#8fcfe2" text-anchor="middle" letter-spacing="3">BRAND CONCEPT</text>`

        : `<rect x="105" y="60" width="220" height="150" rx="12" fill="#0c2845" stroke="#11c8f2" stroke-width="2"/><rect x="125" y="82" width="70" height="95" rx="7" fill="#11c8f2"/><rect x="205" y="82" width="100" height="14" rx="4" fill="#d9edf8"/><rect x="205" y="107" width="80" height="10" rx="4" fill="#5a88a8"/><rect x="205" y="128" width="90" height="10" rx="4" fill="#5a88a8"/><text x="215" y="245" font-size="15" fill="#ffffff" text-anchor="middle" font-weight="700">${title}</text>`;

      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 430 280"><defs><linearGradient id="bg" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#071326"/><stop offset="1" stop-color="#123b5c"/></linearGradient></defs><rect width="430" height="280" fill="url(#bg)"/>${artwork}</svg>`;

      return 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(svg);

    }

    function attachImageFallback(img, label) {

      img.addEventListener('error', function onImageError() {

        img.removeEventListener('error', onImageError);

        img.src = categoryFallbackSvg(label || img.alt || 'Design category');

      });

    }

    document.querySelectorAll('.design-category img').forEach(img => attachImageFallback(img, img.alt));



    const serviceCategories = {

      "Web Development": [

        ["Business Website", "https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=900&q=80", "Professional websites for businesses to explain services, build trust and help customers get in touch."],

        ["Landing Page", "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80", "A focused single page built around one goal, such as getting leads, promoting an offer or collecting sign-ups."],

        ["Portfolio Website", "https://images.unsplash.com/photo-1558655146-9f40138edfeb?auto=format&fit=crop&w=900&q=80", "A personal or business portfolio that presents work, skills, projects and contact details."],

        ["E-commerce Website", "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&q=80", "An online store with product listings, shopping features and clear paths to purchase."],

        ["Website Redesign", "https://images.unsplash.com/photo-1551434678-e076c223a692?auto=format&fit=crop&w=900&q=80", "Improving an existing website's layout, usability, mobile experience and visual style."],

        ["Website Maintenance", "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80", "Updates, content changes, routine checks and small fixes to keep a website working well."]

      ],

      "Graphic Design": [

        ["Logo Design & Brand Identity", "/assets/graphic-design/orbit-goods.webp", "Logos, brand marks, color palettes and typography that give a business a consistent visual identity."],

        ["Social Media Design", "/assets/graphic-design/ember-oak.webp", "Posts, stories, carousel graphics and cover designs for platforms such as Instagram and Facebook."],

        ["Advertising & Ad Creatives", "/assets/graphic-design/motion-club.webp", "Promotional graphics for digital campaigns, product offers and paid advertisements."],

        ["Business Stationery", "/assets/graphic-design/urbannest-stationery.webp", "Business cards, letterheads, envelopes and branded documents for a professional look."],

        ["Print Design", "/assets/graphic-design/form-journal.webp", "Flyers, brochures, posters, menus and pamphlets prepared for printing or digital sharing."],

        ["YouTube & Content Graphics", "/assets/graphic-design/framehouse-content.webp", "Video thumbnails, channel banners, podcast covers and other graphics for creators."],

        ["Packaging & Label Design", "/assets/graphic-design/luma-botanics.webp", "Product boxes, packaging artwork and labels that help products look polished."],

        ["Photo Editing & Image Manipulation", "/assets/graphic-design/still-object.webp", "Image cleanup, retouching, background removal and creative edits for professional visuals."]

      ],

      "Software Development": [

        ["Custom Software", "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80", "Software designed around a business's specific processes, users and requirements."],

        ["Web Application", "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80", "Interactive browser-based tools such as dashboards, portals and workflow apps."],

        ["Desktop Application", "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80", "Computer applications that help users complete specific tasks on their desktop or laptop."],

        ["API / Integration", "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80", "Connecting software systems so they can exchange data and work together."],

        ["Bug Fixes & Improvements", "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80", "Finding and fixing software issues and improving existing features or performance."]

      ],

      "AI Automation": [

        ["AI Chatbot", "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&w=900&q=80", "A conversational assistant that answers common questions and guides users through routine tasks."],

        ["Workflow Automation", "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80", "Automating repetitive steps such as notifications, data entry and task hand-offs."],

        ["AI Assistant Integration", "https://images.unsplash.com/photo-1676299081847-824916de030a?auto=format&fit=crop&w=900&q=80", "Adding AI-powered assistance to suitable business tools and workflows."],

        ["Data Processing Automation", "https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80", "Reducing manual work when sorting, transforming or summarizing structured information."],

        ["Business Process Automation", "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=900&q=80", "Connecting recurring business tasks into more consistent, efficient workflows."]

      ],

      "Cybersecurity": [

        ["Security Consultation", "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&w=900&q=80", "Discussing security goals and practical ways to improve protection for systems you own or manage."],

        ["Website Security Review", "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=900&q=80", "Reviewing an authorized website for common security configuration and protection issues."],

        ["Authorized Vulnerability Assessment", "https://images.unsplash.com/photo-1510511459019-5dda7724fd87?auto=format&fit=crop&w=900&q=80", "A scoped assessment of systems with the owner's permission to identify potential weaknesses."],

        ["Security Hardening", "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80", "Improving secure settings, access controls, updates and basic defensive practices."],

        ["Cybersecurity Guidance", "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=900&q=80", "Beginner-friendly guidance on safer computing, account protection and security fundamentals."]

      ],

      "IT Support": [

        ["PC / Laptop Troubleshooting", "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?auto=format&fit=crop&w=900&q=80", "Diagnosing common computer issues and helping restore normal operation."],

        ["Software Installation & Setup", "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=900&q=80", "Installing and configuring legitimate software and essential system tools."],

        ["Network / Wi-Fi Support", "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&w=900&q=80", "Helping diagnose common home or small-office connectivity and Wi-Fi issues."],

        ["System Optimization", "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&w=900&q=80", "Checking startup apps, storage and settings to improve everyday system performance."],

        ["Backup & Data Transfer", "https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=900&q=80", "Helping organize backups and move files between devices or storage locations."]

      ],

      "Not sure yet": [["Help me choose the right service", "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=900&q=80", "Tell us your goal and we can help identify which service category best fits your project."]]

    };

    function updateServiceCategories() {

      const service = projectService.value;

      const options = serviceCategories[service] || [];

      const placeholderOption = document.createElement("option");

      placeholderOption.value = "";

      placeholderOption.textContent = "Select a category";

      serviceCategory.replaceChildren(placeholderOption);

      serviceCategoryPreview.replaceChildren();

      options.forEach(([category, image, description]) => {

        const option = document.createElement("option");

        option.value = category;

        option.textContent = category;

        serviceCategory.appendChild(option);

        const card = document.createElement("article");

        card.className = "design-category";

        const img = document.createElement("img");

        img.src = image;

        img.alt = category;

        img.loading = "lazy";

        attachImageFallback(img, category);

        const info = document.createElement("div");

        info.className = "design-category-info";

        const heading = document.createElement("h3");

        heading.textContent = category;

        const paragraph = document.createElement("p");

        paragraph.textContent = description;

        const choose = document.createElement("button");

        choose.type = "button";

        choose.className = "btn btn-outline";

        choose.textContent = "Choose this category";

        choose.classList.add("category-choose");

        choose.addEventListener("click", () => {

          serviceCategory.value = category;

          serviceCategory.dispatchEvent(new Event("change", { bubbles: true }));

        });

        if (service === "Graphic Design") {
          const note = document.createElement("span");
          note.className = "concept";
          note.textContent = "Concept project · AI-assisted";
          img.alt = category + " — fictional concept example";
          img.width = 1536;
          img.height = 1024;
          info.append(note);
        }

        info.append(heading, paragraph, choose);

        card.append(img, info);

        serviceCategoryPreview.appendChild(card);

      });

      serviceCategoryField.hidden = options.length === 0;

      serviceCategoryPreview.hidden = options.length === 0;

      serviceCategory.required = options.length > 0;

      serviceCategoryPreview.setAttribute("aria-label", service + " categories and descriptions");

    }

    // Hide category cards after the client chooses a category, and restore them if cleared.
    serviceCategory.addEventListener("change", () => {
      const hasCategories = (serviceCategories[projectService.value] || []).length > 0;
      serviceCategoryPreview.hidden = !hasCategories || Boolean(serviceCategory.value);
    });

    projectService.addEventListener("change", updateServiceCategories);

    // Initialize the dependent category list and cards on page load.

    updateServiceCategories();



    // Keep category cards visually complete if a remote image is unavailable.

    document.querySelectorAll(".design-category img").forEach(img => {

      img.addEventListener("error", () => {

        if (img.dataset.fallbackApplied) return;

        img.dataset.fallbackApplied = "true";

        const label = (img.alt || "NexOrbit design").replace(/[<>&**\\"**']/g, "").slice(0, 48);

        const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="900" height="520" viewBox="0 0 900 520"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#071326"/><stop offset="1" stop-color="#087fa8"/></linearGradient></defs><rect width="900" height="520" fill="url(#g)"/><circle cx="450" cy="210" r="105" fill="none" stroke="#12c9f5" stroke-width="8"/><path d="M390 250 L450 130 L510 250 L475 250 L450 200 L425 250 Z" fill="#12c9f5"/><text x="450" y="380" text-anchor="middle" font-family="Arial,sans-serif" font-size="28" font-weight="700" fill="#ffffff">NEXORBIT</text><text x="450" y="425" text-anchor="middle" font-family="Arial,sans-serif" font-size="18" fill="#b8d9e9">${label}</text></svg>`;

        img.src = "data:image/svg+xml;charset=UTF-8," + encodeURIComponent(svg);

      });

      if (img.complete && img.naturalWidth === 0) img.dispatchEvent(new Event("error"));

    });



    const workFilters = document.querySelectorAll(".work-filter");

    const workCards = document.querySelectorAll(".work-card[data-category]");

    const categoryDetails = document.getElementById("categoryDetails");

    const designCategoryGrid = document.getElementById("designCategoryGrid");

    const workProjectGrid = document.getElementById("workProjectGrid");

    const workCategoryServices = {

      web: "Web Development",

      graphic: "Graphic Design",

      software: "Software Development",

      ai: "AI Automation",

      cybersecurity: "Cybersecurity",

      it: "IT Support"

    };



    function renderSelectedWorkCategories(serviceName) {

      const items = serviceCategories[serviceName] || [];

      designCategoryGrid.replaceChildren();

      items.forEach(([name, image, description]) => {

        const card = document.createElement("article");

        card.className = "design-category";

        const img = document.createElement("img");

        img.src = image;

        img.alt = name + " example";

        img.loading = "lazy";

        attachImageFallback(img, name);

        const info = document.createElement("div");

        info.className = "design-category-info";

        const heading = document.createElement("h3");

        heading.textContent = name;

        const paragraph = document.createElement("p");

        paragraph.textContent = description;

        if (serviceName === "Graphic Design") {
          const note = document.createElement("span");
          note.className = "concept";
          note.textContent = "Concept project · AI-assisted";
          img.alt = name + " — fictional concept example";
          img.width = 1536;
          img.height = 1024;
          info.append(note);
        }

        info.append(heading, paragraph);

        card.append(img, info);

        designCategoryGrid.appendChild(card);

      });

    }



    workFilters.forEach(button => {

      button.addEventListener("click", () => {

        const filter = button.dataset.filter;

        workFilters.forEach(item => item.setAttribute("aria-pressed", String(item === button)));

        const isServiceCategory = Object.prototype.hasOwnProperty.call(workCategoryServices, filter);

        designCategoryGrid.hidden = !isServiceCategory;

        workProjectGrid.hidden = isServiceCategory && filter !== "web";

        categoryDetails.hidden = true;



        if (isServiceCategory) {

          renderSelectedWorkCategories(workCategoryServices[filter]);

        }

        workCards.forEach(card => {

          const categories = (card.dataset.category || "").split(/\s+/);

          card.hidden = filter !== "all" && !categories.includes(filter);

        });

      });

    });

    document.querySelectorAll("[data-service]").forEach(link => {

      link.addEventListener("click", () => {

        const service = link.dataset.service;

        const select = document.getElementById("projectService");

        if (select) {

          select.value = service;

          select.dispatchEvent(new Event("change"));

        }

      });

    });



    navLinks.querySelectorAll("a").forEach(link => {

      link.addEventListener("click", () => {

        navLinks.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

      });

    });

// Prefill only single, recognized URL values. User changes never reapply the URL.
{
  const params = new URLSearchParams(window.location.search);
  const singleParam = name => {
    const values = params.getAll(name);
    return values.length === 1 ? values[0] : "";
  };
  const requestedService = singleParam("service");
  const requestedCategory = singleParam("category");
  const requestedProject = singleParam("project");
  const requestedPackage = singleParam("package");
  const serviceIsValid = Array.from(projectService.options).some(option => option.value && option.value === requestedService);

  if (serviceIsValid) {
    projectService.value = requestedService;
    projectService.dispatchEvent(new Event("change"));
  }

  // Apply a category only after the recognized service has populated its options.
  const categoryIsValid = serviceIsValid &&
    Array.from(serviceCategory.options).some(option => option.value && option.value === requestedCategory);

  if (categoryIsValid) {
    serviceCategory.value = requestedCategory;
    serviceCategory.dispatchEvent(new Event("change", { bubbles: true }));
  }

  // Portfolio references are recognized concepts, never arbitrary URL text.
  const designReferences = {
    "orbit-goods": { category: "Logo Design & Brand Identity", label: "Orbit Goods — logo & identity concept" },
    "ember-oak": { category: "Social Media Design", label: "Ember & Oak — social campaign concept" },
    "motion-club": { category: "Advertising & Ad Creatives", label: "Motion Club — ad campaign concept" },
    "urbannest-stationery": { category: "Business Stationery", label: "UrbanNest — stationery concept" },
    "form-journal": { category: "Print Design", label: "Form Journal — editorial concept" },
    "framehouse-content": { category: "YouTube & Content Graphics", label: "FrameHouse — content graphics concept" },
    "luma-botanics": { category: "Packaging & Label Design", label: "Luma Botanics — packaging concept" },
    "still-object": { category: "Photo Editing & Image Manipulation", label: "Still Object — photo composition concept" },
    "urbannest-natural": { category: "Logo Design & Brand Identity", label: "UrbanNest — natural brand direction" },
    "urbannest-modern": { category: "Logo Design & Brand Identity", label: "UrbanNest — modern brand direction" },
    "urbannest-bold": { category: "Logo Design & Brand Identity", label: "UrbanNest — bold brand direction" }
  };

  const reference = Object.hasOwn(designReferences, requestedProject)
    ? designReferences[requestedProject]
    : null;

  if (categoryIsValid && requestedService === "Graphic Design" && reference && reference.category === requestedCategory) {
    activeDesignReference = reference;

    const field = document.createElement("div");
    field.id = "designReferenceField";
    field.className = "field full";
    const label = document.createElement("label");
    label.htmlFor = "designReference";
    label.textContent = "Design reference (optional)";
    const input = document.createElement("input");
    input.id = "designReference";
    input.name = "designReference";
    input.type = "text";
    input.readOnly = true;
    input.value = reference.label;
    input.setAttribute("aria-describedby", "designReferenceNote");
    const note = document.createElement("p");
    note.id = "designReferenceNote";
    note.className = "form-note";
    note.textContent = "Concept example selected from our portfolio. Describe the design you need below.";
    const actions = document.createElement("div");
    actions.className = "form-actions";
    const clear = document.createElement("button");
    clear.id = "clearDesignReference";
    clear.type = "button";
    clear.className = "btn btn-outline";
    clear.textContent = "Remove reference";
    clear.addEventListener("click", () => {
      clearDesignReference();
      serviceCategory.focus();
    });
    actions.append(clear);
    field.append(label, input, note, actions);
    serviceCategoryField.after(field);

  }

  // Package preferences remain tied to the linked service. Graphic Design
  // packages apply only to logo and brand identity work.
  const allowedServices = ["Web Development", "Graphic Design", "Software Development", "AI Automation", "Cybersecurity", "IT Support"];
  if (serviceIsValid && allowedServices.includes(requestedService) && packageOptions.includes(requestedPackage)) {
    packageServiceScope = requestedService;

    // Older package links omitted the category. Do not replace an explicit
    // valid category, or infer one from ambiguous duplicate category values.
    if (requestedService === "Graphic Design" && !categoryIsValid && params.getAll("category").length <= 1) {
      serviceCategory.value = brandIdentityCategory;
      serviceCategory.dispatchEvent(new Event("change", { bubbles: true }));
    }

    const field = document.createElement("div");
    field.id = "projectPackageField";
    field.className = "field full";
    const label = document.createElement("label");
    label.htmlFor = "projectPackage";
    label.textContent = "Preferred package (optional)";
    const select = document.createElement("select");
    select.id = "projectPackage";
    select.name = "projectPackage";
    select.setAttribute("aria-describedby", "projectPackageNote");
    ["", ...packageOptions].forEach(value => {
      const option = document.createElement("option");
      option.value = value;
      option.textContent = value || "Not specified";
      select.append(option);
    });
    select.value = requestedPackage;
    const note = document.createElement("p");
    note.id = "projectPackageNote";
    note.className = "form-note";
    note.textContent = requestedService === "Graphic Design"
      ? "These packages cover Logo Design & Brand Identity. Your selection is a scope preference, not a confirmed quotation."
      : "Your package is a scope preference, not a confirmed quotation.";
    field.append(label, select, note);
    projectService.closest(".field").after(field);
    syncPackagePreference();
  }

  // Currency is optional for Graphic Design, Web Development, Software Development, AI Automation and Cybersecurity, independent of
  // country and package choice. Only a currency code is carried into messages.
  const currencyField = document.createElement("div");
  currencyField.id = "projectCurrencyField";
  currencyField.className = "field full";
  const currencyLabel = document.createElement("label");
  currencyLabel.htmlFor = "projectCurrency";
  currencyLabel.textContent = "Preferred currency (optional)";
  const currencySelect = document.createElement("select");
  currencySelect.id = "projectCurrency";
  currencySelect.name = "projectCurrency";
  currencySelect.setAttribute("aria-describedby", "projectCurrencyNote");
  ["", ...currencyOptions].forEach(value => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value || "Not specified";
    currencySelect.append(option);
  });
  const currencyNote = document.createElement("p");
  currencyNote.id = "projectCurrencyNote";
  currencyNote.className = "form-note";
  currencyNote.textContent = "Choose the preferred currency for Graphic Design, Web Development, Software Development, AI Automation or Cybersecurity quotations.";
  currencyField.append(currencyLabel, currencySelect, currencyNote);
  serviceCategoryField.after(currencyField);

  const requestedCurrency = singleParam("currency");
  if (serviceIsValid && ["Graphic Design", "Web Development", "Software Development", "AI Automation", "Cybersecurity"].includes(requestedService) && currencyOptions.includes(requestedCurrency)) {
    currencySelect.value = requestedCurrency;
  }
  syncCurrencyPreference();

  projectService.addEventListener("change", () => {
    clearDesignReference();
    syncPackagePreference();
    syncCurrencyPreference(true);
  });
  serviceCategory.addEventListener("change", () => {
    clearDesignReference();
    syncPackagePreference();
  });
  inquiryForm.addEventListener("reset", () => {
    clearDesignReference();
    // Synchronize in the next task, after the browser resets form controls.
    setTimeout(() => {
      updateServiceCategories();
      syncPackagePreference();
      syncCurrencyPreference(true);
    }, 0);
  });
}
