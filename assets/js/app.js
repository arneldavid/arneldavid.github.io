(() => {
  const data = window.PORTFOLIO;
  const $ = (selector, parent = document) => parent.querySelector(selector);
  const enabledPages = () => data.pages.filter((page) => page.enabled);
  const canHoverSwitchTheme = () => window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches;
  const displayedProjectTheme = () => committedTheme;
  const safe = (value) => String(value ?? "").replace(/[&<>'"]/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", "'": "&#39;", '"': "&quot;" }[character]));
  const external = (url, label) => url && url !== "#" ? `<a class="text-link" href="${safe(url)}" target="_blank" rel="noreferrer">${label} <span aria-hidden="true">↗</span></a>` : "";
  let revealObserver;
  let sectionObserver;
  let routeTimer;
  let themeTimer;
  let themeHoverTimer;
  let typingTimer;
  let aboutTypingTimer;
  let aboutTypingGeneration = 0;
  let themeTitleTimers = [];
  let activeProjectTag = "all";
  let suspendedVideoFrame = null;
  let suspendedVideoSrc = "";
  const imageZoom = {
    scale: 1,
    x: 0,
    y: 0,
    pointerId: null,
    startX: 0,
    startY: 0,
    startPanX: 0,
    startPanY: 0,
    dragged: false,
    suppressClick: false,
    suppressClickTimer: 0
  };
  let lastDesktop = window.matchMedia("(min-width: 1024px)").matches;
  const projectThemes = {
    "Softwares": "apps-extensions",
    "AI Systems": "ai-systems",
    "Graphics and Designs": "content-design",
    "SaaS Platform": "ai-systems",
    "Desktop App": "apps-extensions",
    "Analytics": "data-airtable",
    "AI": "ai-systems",
    "Automation": "automation",
    "E-commerce": "apps-extensions",
    "Data Extraction": "data-airtable",
    "Chrome Extension": "apps-extensions",
    "Market Research": "data-airtable",
    "Lead Generation": "automation",
    "Data Management": "data-airtable",
    "Content Generation": "content-design",
    "Analytics Dashboard": "data-airtable",
    "Data Pipeline": "data-airtable",
    "CRM": "data-airtable",
    "SEO": "content-design",
    "Google Apps Script": "automation",
    "AI Content": "content-design",
    "Airtable": "data-airtable",
    "AI Video": "ai-systems",
    "API Integration": "automation",
    "Data Modeling": "data-airtable",
    "WhatsApp": "apps-extensions",
    "Graphic Design": "content-design",
    "Illustration": "content-design",
    "Digital Art": "content-design",
    "n8n": "automation",
    "Make": "automation",
    "Adobe Photoshop": "content-design"
  };
  const themeNames = {
    featured: "All",
    automation: "Automation",
    "apps-extensions": "Softwares",
    "data-airtable": "Data Management",
    "ai-systems": "AI Systems",
    "content-design": "Graphics and Designs"
  };
  const projectListKeys = {
    featured: "all",
    automation: "automation",
    "apps-extensions": "softwares",
    "data-airtable": "dataManagement",
    "ai-systems": "aiSystems",
    "content-design": "graphicsAndDesigns"
  };
  const featuredProjectIds = (theme) => data.featuredProjectIdsByTheme[projectListKeys[theme]];
  const projectsPageFeaturedProjectIds = (theme) => data.projectsPageFeaturedProjectIdsByTheme[projectListKeys[theme]];
  let committedTheme = "featured";

  function icon(name) {
    const icons = {
      menu: "☰", close: "×", arrow: "↗", github: "◉", linkedin: "in", facebook: "f", instagram: "◎", youtube: "▶", telegram: "➤", mail: "@", whatsapp: "◌", download: "↓", command: "⌘"
    };
    return icons[name] || "•";
  }

  function renderShell() {
    document.title = `${data.person.name} | Software, Automation & AI`;
    $("#site-header").innerHTML = `
      <div class="header-inner">
        <a class="brand" href="#/home" aria-label="${safe(data.person.name)} home"><span class="brand-mark">${safe(data.person.shortName)}</span><span class="brand-copy"><strong>${safe(data.person.name)}</strong><small>PORTFOLIO</small></span></a>
        <nav class="desktop-nav" aria-label="Primary navigation">${enabledPages().map((page) => `<a href="#/${page.id}" data-route="${page.id}">${safe(page.label)}</a>`).join("")}</nav>
        <div class="nav-context" data-nav-context aria-label="Current page: Home; current section: Hero"><span data-page-indicator>HOME</span><span aria-hidden="true">/</span><span data-section-indicator>HERO</span></div>
        <div class="header-actions">
          <button class="command-trigger" type="button" title="Quick navigation (press /)" aria-label="Open quick navigation" aria-haspopup="dialog" aria-expanded="false" aria-controls="command-dialog">${icon("command")} <span>Menu</span></button>
          <button class="menu-toggle" type="button" aria-label="Open navigation" aria-expanded="false" aria-controls="mobile-nav">${icon("menu")}</button>
        </div>
      </div>
      <nav class="mobile-nav" id="mobile-nav" aria-label="Mobile navigation">${enabledPages().map((page) => `<a href="#/${page.id}" data-route="${page.id}"><small>${page.icon}</small>${safe(page.label)}</a>`).join("")}</nav><span class="scroll-progress" aria-hidden="true"></span>`;
    $("#site-footer").innerHTML = `<div class="footer-inner">
      <div class="footer-topline"><a class="footer-brand" href="#/home"><span class="brand-mark">${safe(data.person.shortName)}</span><span><strong>${safe(data.person.name)}</strong><small>BUILDING USEFUL THINGS</small></span></a><p>Thoughtful software. Clearer work.</p></div>
      <nav class="footer-nav" aria-label="Footer navigation">${enabledPages().map((page) => `<a href="#/${page.id}">${safe(page.label)}<span aria-hidden="true">↗</span></a>`).join("")}</nav>
      <div class="footer-bottom"><span>© ${new Date().getFullYear()} ${safe(data.person.name)}</span><span class="mono">Built with curiosity + code.</span><a href="#/contact">Let’s connect <b>↗</b></a></div>
    </div>`;
  }

  function projectVisual(project, index = 0, withThumbnail = false, thumbnailOverride = "") {
    const marks = ["◌", "△", "✦"];
    const categories = project.tags || [project.category];
    const thumbnailPath = thumbnailOverride || project.thumbnail;
    const thumbnail = withThumbnail
      ? `<div class="project-visual-thumb">${thumbnailPath
        ? `<img class="project-preview-frame" src="${safe(thumbnailPath)}" alt="${safe(project.thumbnailAlt || `${project.title} project preview`)}" loading="lazy" decoding="async" />`
        : `<div class="project-visual-thumb-placeholder" aria-hidden="true"><div class="project-thumb-screen"></div><small>PROJECT PREVIEW</small></div>`}</div>`
      : "";
    const overlays = withThumbnail
      ? ""
      : `<div class="visual-grid"></div><span class="project-mark" aria-hidden="true">${safe(project.mark || marks[index % marks.length])}</span><div class="project-visual-categories" aria-label="Project categories">${categories.map((tag) => `<span>${safe(tag)}</span>`).join("")}</div>`;
    return `<div class="project-visual ${safe(project.accent)}">${overlays}${thumbnail}</div>`;
  }

  function projectModalThumbnail(project) {
    if (!project.thumbnail) {
      return `<div class="pm-cover pm-cover-placeholder" aria-hidden="true"><span>${safe(project.mark || project.title.slice(0, 1))}</span><strong>PROJECT PREVIEW</strong></div>`;
    }
    return `<figure class="pm-cover"><img src="${safe(project.thumbnail)}" alt="${safe(project.thumbnailAlt || `${project.title} project thumbnail`)}" loading="eager" decoding="async" draggable="false" /></figure>`;
  }

  function renderRelatedProjects(project, selectedCategory = "") {
    const categories = project.tags || (project.category ? [project.category] : []);
    const related = data.projects.map((candidate, index) => {
      const candidateCategories = candidate.tags || (candidate.category ? [candidate.category] : []);
      const matchedCategories = categories.filter((category) => candidateCategories.includes(category));
      return { candidate, index, candidateCategories, matchedCategories };
    }).filter(({ candidate, candidateCategories, matchedCategories }) => {
      if (candidate === project) return false;
      return selectedCategory
        ? candidateCategories.includes(selectedCategory)
        : matchedCategories.length > 0;
    }).sort((a, b) => b.matchedCategories.length - a.matchedCategories.length || a.index - b.index).slice(0, 4);

    if (!related.length) return "";
    return `<p class="pm-label pm-related-label">RELATED PROJECTS</p><div class="pm-related-grid">${related.map(({ candidate, index, candidateCategories, matchedCategories }) => {
      const thumbnail = candidate.thumbnailCompact || candidate.thumbnail;
      const category = selectedCategory || matchedCategories[0] || candidateCategories[0];
      return `<button class="pm-related-card" type="button" data-related-project="${index}" aria-label="Open ${safe(candidate.title)} project">
        <span class="pm-related-thumb" aria-hidden="true">${thumbnail
          ? `<img src="${safe(thumbnail)}" alt="" loading="lazy" decoding="async" />`
          : `<span>${safe(candidate.mark || candidate.title.slice(0, 1))}</span>`}</span>
        <span class="pm-related-copy"><strong>${safe(candidate.title)}</strong><small>${safe(category || "Project")}</small></span>
      </button>`;
    }).join("")}</div>`;
  }

  function projectCard(project, index, compact = false, theme = "featured", position = 0, listing = false) {
    const stack = project.stack || [];
    const links = project.links || {};
    const categories = project.tags || (project.category ? [project.category] : []);
    const layout = position === 0 || position === 3 ? "project-card--wide" : "project-card--narrow";
    const contentBlocks = project.content || [
      ...(project.challenge ? [{ type: "text", heading: "The challenge", paragraphs: [project.challenge] }] : []),
      ...(project.impact ? [{ type: "text", heading: "The impact", paragraphs: [project.impact] }] : [])
    ];
    const metadata = [
      ["My role", project.role],
      ["Client", project.client],
      ["Team", project.team],
      ["Duration", project.duration]
    ].filter(([, value]) => value);
    const dataRows = theme === "data-airtable"
      ? [
        ["SCOPE", categories.slice(0, 2).join(" / ") || "Project data"],
        ["TOOLS", stack.slice(0, 3).join(" · ") || "Project stack"],
        ["OUTCOME", project.impact || project.summary]
      ]
      : [];
    const previewCategories = categories.slice(0, 6);
    const mainTheme = theme;
    const cardThumbnail = !listing && layout === "project-card--narrow"
      ? project.thumbnailCompact || project.thumbnail
      : project.thumbnail;
    const cardContextLabel = listing
      ? (layout === "project-card--wide" ? "8-COL WIDE" : "4-COL PORTRAIT")
      : (categories[categories.length - 1] || "Case study");
    const cardTopBadges = listing
      ? `<span class="project-card-role">${safe(project.role || categories[0] || "Project")}</span>`
      : `<div class="project-card-top-tags" aria-label="Project tags">${categories.map((tag) => `<span>${safe(tag)}</span>`).join("")}</div>`;
    const cardPreviewCategories = listing
      ? `<div class="project-card-preview-categories">${previewCategories.map((tag) => `<span>${safe(tag)}</span>`).join("")}${categories.length > previewCategories.length ? `<span class="project-card-category-count">+${categories.length - previewCategories.length}</span>` : ""}</div>`
      : "";
    const cardFooter = listing
      ? `<div class="project-card-static-footer"><span class="project-card-preview-prompt">EXPLORE CASE STUDY <b aria-hidden="true">↓</b></span><span class="project-card-layout-label">${safe(cardContextLabel)}</span></div>`
      : "";
    return `<article class="project-card ${layout} ${compact ? "compact" : ""}${listing ? " project-listing-card" : ""}" tabindex="0" data-project="${index}" data-project-id="${safe(project.id)}" data-card-theme="${safe(mainTheme)}">
      <div class="project-card-viewport">
        <div class="project-card-track">
          <div class="project-card-intro static-layer">
            <div class="project-card-preview-stage">
            ${projectVisual(project, index, true, cardThumbnail)}
              <div class="project-card-static-mark" aria-hidden="true">${safe(project.mark || project.title.slice(0, 1))}</div>
              ${cardTopBadges}
            </div>
            <div class="project-copy project-card-metadata">
              <div>
                ${cardPreviewCategories}
                <div class="project-card-preview-heading"><h3>${safe(project.title)}</h3><p>${safe(project.summary)}</p></div>
              </div>
              ${cardFooter}
            </div>
          </div>
          <div class="project-card-details hover-window-layer">
            <header class="project-card-window-bar">
              <div class="project-card-window-title">
                <span class="project-card-window-dot" aria-hidden="true"></span>
                <span class="project-card-window-name">${safe(project.title)}</span>
              </div>
              <button class="project-card-full-reader" type="button">Full Reader ↗</button>
            </header>
            <div class="project-card-scroll-viewport" tabindex="0" aria-label="Scroll through the ${safe(project.title)} case study">
            <div class="project-card-details-content">
            <section class="project-card-case-study">
              <header class="project-card-case-heading"><p class="project-detail-label">PROJECT CASE STUDY</p><h3>${safe(project.title)}</h3></header>
              <div class="project-card-case-meta">
                ${categories.length ? `<div class="project-card-case-field"><p class="project-detail-label">CATEGORIES</p><div class="project-card-categories" aria-label="Project categories">${categories.map((tag) => `<span>${safe(tag)}</span>`).join("")}</div></div>` : ""}
                ${metadata.map(([label, value]) => `<div class="project-card-case-field"><p class="project-detail-label">${safe(label)}</p><p>${safe(value)}</p></div>`).join("")}
                ${stack.length ? `<div class="project-card-case-field project-card-case-tools"><p class="project-detail-label">TOOLS &amp; TECHNOLOGIES</p><div class="tag-list">${stack.map((item) => `<span>${safe(item)}</span>`).join("")}</div></div>` : ""}
              </div>
              ${dataRows.length ? `<dl class="project-card-data-table">${dataRows.map(([label, value]) => `<div><dt>${safe(label)}</dt><dd>${safe(value)}</dd></div>`).join("")}</dl>` : ""}
              ${project.summary ? `<section class="project-card-case-overview"><p class="project-detail-label">OVERVIEW</p><p>${safe(project.summary)}</p></section>` : ""}
              <div class="project-card-case-content">${contentBlocks.map((block) => renderProjectBlock(block, project, true)).join("")}</div>
              <div class="project-card-links">${external(links.live, "Live preview")}${external(links.code, "Source code")}<button class="project-open" type="button" aria-label="Open ${safe(project.title)} case study">View full case study ${icon("arrow")}</button></div>
            </section>
            </div>
            </div>
          </div>
        </div>
      </div>
    </article>`;
  }

  function projectListingCard(project, index, position, theme) {
    return projectCard(project, index, false, theme, position, true);
  }

  function focusProfile(theme) {
    const profile = data.professionalProfiles?.[theme] || {};
    return {
      label: profile.label || themeNames[theme],
      roles: profile.roles || data.person.role.split(/\s*·\s*/).filter(Boolean),
      intro: profile.intro || data.person.intro,
      aboutHeading: profile.aboutHeading || "Software with a point of view.",
      about: profile.about || data.person.about
    };
  }

  function updateHomePanelAccessibility() {
    const labels = {
      hero: "Home introduction",
      about: "About",
      projects: "Selected work",
      experience: "Experience",
      credentials: "Credentials",
      contact: "Contact"
    };
    document.querySelectorAll(".home-page > [data-scroll-section]").forEach((section) => {
      const label = labels[section.dataset.scrollSection];
      if (!label) return;
      section.setAttribute("aria-label", label);
      if (section.dataset.scrollSection === "hero") section.setAttribute("role", "region");
      section.removeAttribute("tabindex");
    });
  }

  function renderFocusChoices(activeTheme) {
    return Object.entries(themeNames).map(([theme]) => {
      const profile = focusProfile(theme);
      return `<button class="profession-choice ${theme === activeTheme ? "active is-active" : ""}" type="button" aria-pressed="${theme === activeTheme}" data-theme-choice="${theme}">
        <strong>${safe(profile.label)}</strong>
      </button>`;
    }).join("");
  }

  function homePage() {
    const activeTheme = displayedProjectTheme();
    const profile = focusProfile(activeTheme);
    const cards = projectsForTheme(activeTheme);
    return `<section class="page home-page">
      <div class="hero section-wrap" data-scroll-section="hero">
        <div class="identity-layout">
          ${data.person.portrait ? `<div class="identity-portrait"><button class="portrait-button" type="button" data-portrait-menu aria-expanded="false" aria-controls="portrait-menu"><span class="portrait-frame"><img src="${safe(data.person.portrait)}" alt="Portrait of ${safe(data.person.name)}" /><span class="portrait-hover-label">Open site map <b>+</b></span></span></button><nav class="portrait-menu" id="portrait-menu" aria-label="Portfolio pages"><p class="mono">NAVIGATE</p>${enabledPages().filter((page) => page.id !== "home").map((page) => `<a href="#/${page.id}"><span>${page.icon}</span>${safe(page.label)}<b>→</b></a>`).join("")}</nav></div>` : ""}
          <div class="identity-copy">
            <div class="status-pill"><i></i>${safe(data.person.availability)}</div>
            <p class="mono hero-kicker">// ${safe(data.person.location)}</p>
            <p class="intro-label">HELLO, I’M</p>
            <h1 class="identity-name">${safe(data.person.name)}</h1>
            <p class="hero-role"><span data-role-typing>${safe(data.person.role)}</span><span class="typing-cursor" aria-hidden="true"></span></p>
            <p class="hero-copy" data-profile-intro>${safe(profile.intro)}</p>
            <div class="professional-focuses" role="group" aria-label="Choose a professional focus">
              <p class="professional-focuses-label mono">EXPLORE MY SPECIALTIES</p>
              <div class="professional-focus-grid">${renderFocusChoices(activeTheme)}</div>
            </div>
            <div class="hero-actions"><a class="button primary" href="#/projects">Explore my work <span>→</span></a><a class="button quiet" href="#/contact">Get in touch</a></div>
          </div>
        </div>
      </div>
      <section class="section-wrap intro-grid reveal" data-scroll-section="about"><p class="section-label">01 / ABOUT</p><div><h2 data-about-heading data-heading-text="${safe(profile.aboutHeading)}">${safe(profile.aboutHeading)}</h2><p class="about-copy" data-about-copy>${safe(profile.about)}</p></div></section>
      <section class="section-wrap reveal projects-page" data-scroll-section="projects"><div class="section-heading"><div><p class="section-label">02 / SELECTED WORK</p><h2>Things I’ve made<br /><em>and improved.</em></h2></div><a class="text-link" href="#/projects">All projects ${icon("arrow")}</a></div><div class="filter-bar reveal" role="group" aria-label="Choose a project theme">${Object.entries(themeNames).map(([theme, label]) => `<button class="filter ${theme === displayedProjectTheme() ? "active is-active" : ""}" type="button" aria-pressed="${theme === displayedProjectTheme()}" data-theme-choice="${theme}">${safe(theme === "featured" ? "Featured" : label)}</button>`).join("")}</div><p class="theme-caption mono">CURRENT EXPERIENCE <span data-theme-label>${safe(themeNames[document.body.dataset.theme] || "Featured")}</span></p><div class="project-grid all-projects featured-projects${cards.length === 1 ? " has-single-card" : ""}" data-theme-cards="${activeTheme}">${cards.map(({ project, index }, position) => projectCard(project, index, false, activeTheme, position)).join("")}</div></section>
      ${homeExperienceSection()}
      ${homeCredentialsSection()}
      ${contactSection(true)}
    </section>`;
  }

  function projectsPage() {
    const projects = data.projects.map((project, index) => ({ project, index })).filter(({ project }) => !project.placeholder);
    const categories = [...new Set(projects.flatMap(({ project }) => project.tags || (project.category ? [project.category] : [])))].sort((a, b) => a.localeCompare(b));
    const projectThemes = ["featured", "automation", "apps-extensions", "data-airtable", "ai-systems", "content-design"];
    const activeTheme = committedTheme;
    return `<section class="page section-wrap projects-page" data-scroll-section="projects">
      <div class="page-title reveal"><p class="section-label">02 / PROJECTS</p><h1>Selected <em>experiments.</em></h1><p>A collection of problems explored through design, code, and iteration. Select a card for the full story.</p></div>
      <div class="filter-bar project-filter-bar reveal" role="group" aria-label="Filter projects by theme">
        ${projectThemes.map((theme) => `<button class="filter ${theme === activeTheme ? "active is-active" : ""}" type="button" aria-pressed="${theme === activeTheme}" data-theme-choice="${theme}" data-project-theme-filter="${theme === "featured" ? "all" : theme}">${safe(themeNames[theme])}</button>`).join("")}
      </div>
      <div class="project-tag-filter-bar reveal" role="group" aria-label="Filter projects by tag">
        <span class="project-tag-filter-label">TAGS</span>
        <button class="project-tag-filter active is-active" type="button" aria-pressed="true" data-project-tag-filter="all">All tags</button>
        ${categories.map((category) => `<button class="project-tag-filter" type="button" aria-pressed="false" data-project-tag-filter="${safe(category)}">${safe(category)}</button>`).join("")}
      </div>
      <div class="project-listing-grid project-grid" data-project-list data-active-theme="${activeTheme}">${projects.map(({ project, index }, position) => projectListingCard(project, index, position, activeTheme)).join("")}</div>
    </section>`;
  }

  function experiencePage() {
    return `<section class="page section-wrap experience-page" data-scroll-section="experience"><div class="page-title reveal"><p class="section-label">03 / EXPERIENCE</p><h1>Learning in the <em>real world.</em></h1><p>Places, teams, and work that shaped how I build.</p></div><div class="timeline">${data.experience.map((item, index) => `<article class="timeline-item reveal"><div class="timeline-marker"><span>${String(index + 1).padStart(2, "0")}</span></div><div class="timeline-date mono">${safe(item.period)}</div><div class="timeline-content"><p class="eyebrow">${safe(item.company)} · ${safe(item.location)}</p><h2>${safe(item.role)}</h2><p>${safe(item.description)}</p><ul>${item.highlights.map((highlight) => `<li>${experienceHighlight(highlight)}</li>`).join("")}</ul></div></article>`).join("")}</div></section>`;
  }

  function experienceHighlight(highlight) {
    if (typeof highlight === "string") return safe(highlight);
    const projectIndex = data.projects.findIndex((project) => project.id === highlight.projectId);
    const linkStart = highlight.text.indexOf(highlight.linkText);
    if (projectIndex < 0 || linkStart < 0) {
      console.error("Experience project link is misconfigured.", { projectId: highlight.projectId, linkText: highlight.linkText });
      return safe(highlight.text);
    }
    return `${safe(highlight.text.slice(0, linkStart))}<a class="experience-project-link" href="#/projects" data-related-project="${projectIndex}">${safe(highlight.linkText)}</a>${safe(highlight.text.slice(linkStart + highlight.linkText.length))}`;
  }

  function homeExperienceSection() {
    const roles = data.experience.slice(0, 3);
    return `<section class="section-wrap home-experience-section reveal" data-scroll-section="experience">
      <div class="section-heading"><div><p class="section-label">03 / EXPERIENCE</p><h2>Work built around <em>making things better.</em></h2></div><a class="text-link" href="#/experience">Full experience ${icon("arrow")}</a></div>
      <div class="home-experience-list">${roles.map((item, index) => `<article class="home-experience-item reveal" style="--item-index:${index}">
        <div class="home-experience-stamp"><span>ROLE</span><strong>${String(index + 1).padStart(2, "0")}</strong></div><div class="home-experience-copy"><div class="home-experience-meta"><span class="home-experience-date mono">${safe(item.period)}</span><p class="eyebrow">${safe(item.company)} · ${safe(item.location)}</p></div><h3>${safe(item.role)}</h3><p class="home-experience-summary">${safe(item.description)}</p><ul>${item.highlights.slice(0, 2).map((highlight) => `<li>${experienceHighlight(highlight)}</li>`).join("")}</ul></div>
      </article>`).join("")}</div>
    </section>`;
  }

  function credentialCard(credential) {
    return `<article class="home-credential-card reveal${credential.placeholder ? " is-placeholder" : ""}">
      <div class="home-credential-meta"><span>${safe(credential.issuer)}</span><span>${safe(credential.date)}</span></div>
      <h3>${safe(credential.title)}</h3><p>${safe(credential.detail)}</p>
      ${credential.placeholder ? `<span class="placeholder-label">SAMPLE · EDIT BEFORE PUBLISHING</span>` : external(credential.url, "View credential")}
    </article>`;
  }

  function skillGroupCards() {
    return (data.skillGroups || []).map((group) => `<article class="tool-category reveal"><h3>${safe(group.name)}</h3><div class="tool-badges">${group.items.map((skill) => `<span>${safe(skill)}</span>`).join("")}</div></article>`).join("");
  }

  function homeCredentialsSection() {
    const education = data.credentials.filter((credential) => credential.kind === "Education");
    return `<section class="section-wrap home-credentials-section reveal" data-scroll-section="credentials">
      <div class="section-heading"><div><p class="section-label">04 / CREDENTIALS</p><h2>Grounded in learning, <em>ready to keep growing.</em></h2></div><a class="text-link" href="#/credentials">Credentials &amp; learning ${icon("arrow")}</a></div>
      ${credentialsIntroduction()}
      <div class="home-credentials-grid"><section class="home-credential-group"><h3 class="group-heading">Education</h3><div class="home-education-list">${education.map(credentialCard).join("")}</div></section>
        <section class="home-credential-group home-tools-group"><h3 class="group-heading">Core Stack &amp; Tools</h3><div class="tool-category-list">${skillGroupCards()}</div></section>
      </div>
    </section>`;
  }

  function credentialsIntroduction() {
    const video = data.introductionVideo;
    return `<section class="credentials-introduction reveal" aria-labelledby="credentials-introduction-title">
      <div class="credentials-introduction-copy">
        <p class="section-label">INTRODUCTION</p>
        <h3 id="credentials-introduction-title">Meet Arnel David</h3>
        <p>Get to know me and the work I do in this short introduction.</p>
      </div>
      <div class="credentials-introduction-media">${renderYoutubeVideo(video, "Arnel David")}</div>
    </section>`;
  }

  function credentialsPage() {
    const types = [...new Set(data.credentials.map((credential) => credential.kind))];
    return `<section class="page section-wrap credentials-page" data-scroll-section="credentials"><div class="page-title reveal"><p class="section-label">04 / CREDENTIALS</p><h1>Always <em>learning.</em></h1><p>Formal learning, practical credentials, and the curiosity behind them.</p></div>${credentialsIntroduction()}${types.map((type) => `<section class="credential-group reveal"><h2>${safe(type)}</h2><div class="credential-list">${data.credentials.filter((credential) => credential.kind === type).map((credential) => `<article class="credential-card${credential.placeholder ? " is-placeholder" : ""}"><div><p class="eyebrow">${safe(credential.issuer)} · ${safe(credential.date)}</p><h3>${safe(credential.title)}</h3><p>${safe(credential.detail)}</p>${credential.placeholder ? `<span class="placeholder-label">SAMPLE · EDIT BEFORE PUBLISHING</span>` : ""}</div>${external(credential.url, "View credential")}</article>`).join("")}</section>`).join("")}<section class="credential-group reveal"><h2>Core Stack &amp; Tools</h2><div class="tool-category-list">${skillGroupCards()}</div></section></section>`;
  }

  function contactPage() {
    return contactSection(false);
  }

  function contactSection(isHomepage) {
    const { person } = data;
    const wrapper = isHomepage ? "section-wrap home-contact-section" : "page section-wrap contact-page";
    const links = [
      { href: person.links.github, label: "GitHub", detail: "Explore my code", icon: "github" },
      { href: person.links.linkedin, label: "LinkedIn", detail: "Connect professionally", icon: "linkedin" },
      { href: person.links.whatsapp, label: "WhatsApp", detail: "+63 918 391 2822", icon: "whatsapp" },
      { href: person.links.facebook, label: "Facebook", detail: "Find me on Facebook", icon: "facebook" },
      { href: person.links.instagram, label: "Instagram", detail: "@nel_ar88", icon: "instagram" },
      { href: person.links.youtube, label: "YouTube", detail: "@creativecave88", icon: "youtube" },
      { href: person.links.telegram, label: "Telegram", detail: "@nheldavid116", icon: "telegram" },
      { href: "#/home", label: "Portfolio", detail: "Back to the homepage", icon: "arrow" },
      { href: person.resumeUrl, label: "Resume", detail: "View or download my CV", icon: "download" }
    ].filter((link) => link.href && (!isHomepage || ["WhatsApp", "Telegram"].includes(link.label)));
    const socialLinksLabel = isHomepage ? "Messaging links" : "Social and portfolio links";
    return `<section class="${wrapper} contact-showcase" data-scroll-section="contact">
      <div class="contact-layout"><div class="contact-intro reveal"><p class="section-label">05 / CONTACT</p><h2>Let’s make<br />something <em>matter.</em></h2><p>Have a role, collaboration, or problem worth solving? Tell me what you’re working on.</p>
        <div class="contact-email-row contact-email-row-primary"><a href="mailto:${safe(person.email)}"><span class="contact-icon">${icon("mail")}</span><span><small>MAIN EMAIL</small><strong>${safe(person.email)}</strong></span></a><button type="button" class="copy-email-button" data-copy-email="${safe(person.email)}">Copy</button></div>
        ${person.secondaryEmail ? `<div class="contact-email-row contact-email-row-secondary"><a href="mailto:${safe(person.secondaryEmail)}"><span class="contact-icon">${icon("mail")}</span><span><small>SECONDARY EMAIL</small><strong>${safe(person.secondaryEmail)}</strong></span></a><button type="button" class="copy-email-button" data-copy-email="${safe(person.secondaryEmail)}">Copy</button></div>` : ""}
        <nav class="contact-social-links" aria-label="${socialLinksLabel}">${links.map((link) => `<a href="${safe(link.href)}"${link.href.startsWith("http") || link.href.endsWith(".pdf") ? ' target="_blank" rel="noreferrer"' : ""}><span aria-hidden="true">${icon(link.icon)}</span><span><strong>${safe(link.label)}</strong><small>${safe(link.detail)}</small></span><b aria-hidden="true">↗</b></a>`).join("")}</nav>
      </div>
      <form class="contact-form reveal" data-contact-form>
        <div class="contact-form-heading"><p class="mono">SEND A NOTE</p><span>01 — 03</span></div>
        <label for="contact-name">Name<input id="contact-name" name="name" type="text" autocomplete="name" required maxlength="120" placeholder="Your name" /></label>
        <label for="contact-email">Email<input id="contact-email" name="email" type="email" autocomplete="email" required maxlength="254" placeholder="you@example.com" /></label>
        <label class="contact-message-field" for="contact-message">Message<textarea id="contact-message" name="message" rows="5" required maxlength="5000" placeholder="A little about what you have in mind..."></textarea></label>
        <button class="button primary contact-submit" type="submit">Prepare email <span>↗</span></button>
        <p class="contact-form-note">Your email app will open with the message ready. This site does not send or store form submissions.</p>
        <p class="contact-status" data-contact-status role="status" aria-live="polite"></p>
      </form></div>
    </section>`;
  }

  const renderers = { home: homePage, projects: projectsPage, experience: experiencePage, credentials: credentialsPage, contact: contactPage };
  function getRoute() { const id = location.hash.replace("#/", "").split("/")[0] || "home"; return enabledPages().find((page) => page.id === id) || enabledPages()[0]; }
  function projectSlug(project) {
    const name = String(project.slug || project.title || "project")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
    return `${name || "project"}-${project.id}`;
  }
  function projectLink(slug) {
    // Shareable path URL (projects/<slug>/) rather than a #hash, so it survives LinkedIn and other link wrappers.
    return new URL(`projects/${slug}/`, location.href.split("#")[0].replace(/[^/]*$/, "")).href;
  }
  function renderRoute() {
    const imageViewer = $("#image-viewer-dialog");
    window.clearTimeout(typingTimer);
    window.clearTimeout(aboutTypingTimer);
    aboutTypingGeneration += 1;
    window.clearTimeout(themeHoverTimer);
    clearThemeTitleTimers();
    if (imageViewer.open) imageViewer.close();
    const projectDialog = $("#project-dialog");
    if (projectDialog.open) projectDialog.close();
    const page = getRoute();
    if (!page) return;
    const main = $("#main-content");
    const drawPage = () => {
      document.body.dataset.page = page.id;
      document.documentElement.dataset.theme = committedTheme;
      document.body.dataset.theme = committedTheme;
      main.innerHTML = renderers[page.type] ? renderers[page.type]() : `<section class="page section-wrap"><h1>${safe(page.label)}</h1><p>This page type is not built yet.</p></section>`;
      updateHomePanelAccessibility();
      setCurrentNav(page.id);
      main.classList.remove("is-leaving");
      main.classList.add("is-entering");
      requestAnimationFrame(() => main.classList.remove("is-entering"));
      bindPageInteractions();
      if (page.id === "projects") {
        activeProjectTag = "all";
        applyProjectListingFilters();
      }
      startRoleTyping();
      observeReveals();
      observeSectionTones();
      window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
      updateScrollEffects();
      openProjectFromHash();
    };
    window.clearTimeout(routeTimer);
    if (main.children.length && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      main.classList.add("is-leaving");
      routeTimer = window.setTimeout(drawPage, 150);
    } else {
      drawPage();
    }
  }

  function observeReveals() {
    revealObserver?.disconnect();
    const staggerGroups = [
      ["#main-content [data-about-copy]", 0],
      ["#main-content .project-grid > .project-card", 75],
      ["#main-content .filter-bar > .filter", 40],
      ["#main-content .credential-list > .credential-card", 60],
      ["#main-content .contact-panel > a", 60]
    ];
    staggerGroups.forEach(([selector, delay]) => {
      document.querySelectorAll(selector).forEach((element, index) => {
        element.classList.add("reveal");
        element.style.setProperty("--reveal-delay", `${(index % 5) * delay}ms`);
      });
    });
    document.querySelectorAll("#main-content .intro-grid h2, #main-content .section-heading h2, #main-content .page-title h1, #main-content .contact-hero h1, #main-content .timeline-content h2, #main-content .credential-group > h2").forEach((heading) => {
      heading.classList.add("reveal", "reveal-heading");
    });
    document.querySelectorAll("#main-content .page > *, #main-content .page section > *, #main-content .page article > *").forEach((element) => {
      if (!element.closest(".project-card")) element.classList.add("reveal");
    });
    const targets = document.querySelectorAll("#main-content .reveal");
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      targets.forEach((element) => element.classList.add("visible"));
      return;
    }
    if (!("IntersectionObserver" in window)) {
      targets.forEach((element) => {
        element.classList.add("visible");
        if (element.matches("[data-about-heading]")) startAboutHeadingTyping(element);
      });
      return;
    }
    revealObserver = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        if (entry.target.matches("[data-about-heading]")) startAboutHeadingTyping(entry.target);
        revealObserver.unobserve(entry.target);
      }
    }), { threshold: 0.12, rootMargin: "0px 0px -7%" });
    targets.forEach((element) => revealObserver.observe(element));
  }

  function observeSectionTones() {
    sectionObserver?.disconnect();
    const root = document.documentElement;
    const targets = document.querySelectorAll("#main-content [data-scroll-section], #site-footer[data-scroll-section]");
    if (!targets.length) return;
    root.dataset.scrollSection = targets[0].dataset.scrollSection;
    setCurrentNav(targets[0].dataset.scrollSection);
    if (!("IntersectionObserver" in window)) return;
    const visibleSections = new Map();
    const centerMargin = Math.round(window.innerHeight * .35);
    sectionObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) visibleSections.set(entry.target, entry.intersectionRatio);
        else visibleSections.delete(entry.target);
      });
      const active = [...visibleSections.entries()].sort((first, second) => second[1] - first[1])[0];
      if (active) {
        root.dataset.scrollSection = active[0].dataset.scrollSection;
        setCurrentNav(active[0].dataset.scrollSection);
      }
    }, { threshold: [0, .15, .3, .5, .75, 1], rootMargin: `-${centerMargin}px 0px -${centerMargin}px 0px` });
    targets.forEach((target) => sectionObserver.observe(target));
  }

  function routeForSection(section) {
    if (section === "hero" || section === "about") return "home";
    if (section === "footer") return "contact";
    return section;
  }

  function setCurrentNav(section) {
    const page = document.body.dataset.page || getRoute()?.id || "home";
    const sectionRoute = routeForSection(section);
    const pageLabel = enabledPages().find((item) => item.id === page)?.label || page;
    const sectionName = ({ hero: "Hero", about: "About", projects: "Projects", experience: "Experience", credentials: "Credentials", contact: "Contact", footer: "Footer" })[section] || section;
    const sectionLabel = section === page ? "Overview" : sectionName;
    const context = $("[data-nav-context]");
    if (context) {
      $("[data-page-indicator]", context).textContent = pageLabel.toUpperCase();
      $("[data-section-indicator]", context).textContent = sectionLabel.toUpperCase();
      context.setAttribute("aria-label", `Current page: ${pageLabel}; current section: ${sectionLabel}`);
    }
    document.querySelectorAll(".desktop-nav [data-route], .mobile-nav [data-route]").forEach((link) => {
      const pageCurrent = link.dataset.route === page;
      const sectionCurrent = link.dataset.route === sectionRoute;
      link.classList.toggle("is-page-current", pageCurrent);
      link.classList.toggle("is-section-current", sectionCurrent);
      link.classList.toggle("is-current", sectionCurrent);
      link.classList.toggle("active", pageCurrent);
      if (pageCurrent) link.setAttribute("aria-current", "page");
      else if (sectionCurrent) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }

  function projectsForTheme(theme) {
    const featuredIds = featuredProjectIds(theme) || [];
    const matches = featuredIds.map((id) => {
      const index = data.projects.findIndex((project) => project.id === id && !project.placeholder);
      return index < 0 ? null : { project: data.projects[index], index };
    }).filter((entry) => entry !== null);
    return matches.slice(0, 4);
  }

  function clearThemeTitleTimers() {
    themeTitleTimers.forEach((timer) => window.clearTimeout(timer));
    themeTitleTimers = [];
  }

  function animateThemeCardText(grid) {
    clearThemeTitleTimers();
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    grid.querySelectorAll(".project-card").forEach((card, cardIndex) => {
      const title = $(".project-card-preview-heading h3", card);
      const overview = $(".project-card-preview-heading p", card);
      if (!title || !overview) return;
      const fullTitle = title.textContent.trim();
      title.setAttribute("aria-label", fullTitle);
      title.setAttribute("aria-live", "off");
      if (reducedMotion) return;
      title.textContent = "";
      title.classList.add("is-typing");
      overview.classList.add("is-theme-arriving");
      overview.addEventListener("animationend", () => overview.classList.remove("is-theme-arriving"), { once: true });
      let characterIndex = 0;
      const typeNextCharacter = () => {
        if (!title.isConnected) return;
        characterIndex += 1;
        title.textContent = fullTitle.slice(0, characterIndex);
        if (characterIndex < fullTitle.length) {
          themeTitleTimers.push(window.setTimeout(typeNextCharacter, 16));
        } else {
          title.classList.remove("is-typing");
        }
      };
      themeTitleTimers.push(window.setTimeout(typeNextCharacter, cardIndex * 65));
    });
  }

  function renderThemeCards(theme, animateText = false) {
    const grid = $("[data-theme-cards]");
    if (!grid) return;
    const activeTheme = displayedProjectTheme();
    const cards = projectsForTheme(activeTheme);
    grid.className = `project-grid all-projects featured-projects${cards.length === 1 ? " has-single-card" : ""}`;
    grid.dataset.themeCards = activeTheme;
    grid.innerHTML = cards.map(({ project, index }, position) => projectCard(project, index, false, activeTheme, position)).join("");
    bindProjectCardInteractions(grid);
    if (animateText) animateThemeCardText(grid);
    observeReveals();
    updateScrollEffects();
  }

  function applyProjectListingFilters() {
    const grid = $("[data-project-list]");
    if (!grid) return;
    const cards = [...grid.querySelectorAll("[data-project]")];
    const activeTheme = grid.dataset.activeTheme;
    const themeProjectIds = projectsPageFeaturedProjectIds(activeTheme);
    cards.forEach((card) => {
      const project = data.projects[Number(card.dataset.project)];
      const tags = project?.tags || (project?.category ? [project.category] : []);
      const matchesTag = activeProjectTag === "all" || tags.includes(activeProjectTag);
      const themeOrder = themeProjectIds.indexOf(project?.id);
      const matchesTheme = themeOrder >= 0;
      card.style.order = String(activeProjectTag === "all" ? themeOrder : Number(card.dataset.project));
      card.hidden = !matchesTag || (activeProjectTag === "all" && !matchesTheme);
      if (!card.hidden) {
        card.dataset.cardTheme = activeTheme;
        card.classList.add("reveal", "visible");
      }
    });
  }

  function setTheme(theme, { persist = true, focusButton = false } = {}) {
    if (!themeNames[theme]) return;
    const previousTheme = document.documentElement.dataset.theme;
    const activeTheme = theme;
    const shouldPersist = persist;
    if (shouldPersist) committedTheme = theme;
    window.clearTimeout(themeTimer);
    document.documentElement.dataset.theme = activeTheme;
    document.body.dataset.theme = activeTheme;
    try {
      if (shouldPersist) localStorage.setItem("portfolio-theme", theme);
    } catch {}
    document.querySelectorAll("[data-theme-choice]").forEach((button) => {
      const selected = button.dataset.themeChoice === activeTheme;
      button.classList.toggle("active", selected);
      button.classList.toggle("is-active", selected);
      button.setAttribute("aria-pressed", String(selected));
      if (focusButton && selected) button.focus({ preventScroll: true });
    });
    document.querySelectorAll("[data-theme-label]").forEach((label) => {
      label.textContent = themeNames[activeTheme];
    });
    if (document.body.dataset.page === "home") {
      const profile = focusProfile(activeTheme);
      const profileIntro = $("[data-profile-intro]");
      const aboutHeading = $("[data-about-heading]");
      const aboutCopy = $("[data-about-copy]");
      if (profileIntro) profileIntro.textContent = profile.intro;
      if (aboutHeading) {
        aboutHeading.dataset.headingText = profile.aboutHeading;
        if (aboutHeading.classList.contains("visible")) {
          startAboutHeadingTyping(aboutHeading);
        } else {
          window.clearTimeout(aboutTypingTimer);
          aboutTypingGeneration += 1;
          aboutHeading.textContent = profile.aboutHeading;
        }
      }
      if (aboutCopy) aboutCopy.textContent = profile.about;
      if (aboutCopy?.classList.contains("visible")) animateAboutCopy(aboutCopy);
      renderThemeCards(activeTheme, activeTheme !== previousTheme);
      if (activeTheme !== previousTheme) startRoleTyping();
    }
    if (document.body.dataset.page === "projects") {
      activeProjectTag = "all";
      const projectGrid = $("[data-project-list]");
      if (projectGrid) projectGrid.dataset.activeTheme = activeTheme;
      document.querySelectorAll("[data-project-tag-filter]").forEach((button) => {
        const selected = button.dataset.projectTagFilter === "all";
        button.classList.toggle("active", selected);
        button.classList.toggle("is-active", selected);
        button.setAttribute("aria-pressed", String(selected));
      });
      applyProjectListingFilters();
    }
    const grid = $(".project-grid");
    if (grid) {
      grid.classList.remove("theme-morphing");
      void grid.offsetWidth;
      grid.classList.add("theme-morphing");
      themeTimer = window.setTimeout(() => grid.classList.remove("theme-morphing"), 420);
    }
  }

  function openProjectByIndex(index) {
    const project = index < 0
      ? projectsForTheme(displayedProjectTheme()).find((item) => item.index === index)?.project
      : data.projects[index];
    if (!project) return;
    const dialog = $("#project-dialog");
    const links = project.links || {};
    const categories = project.tags || (project.category ? [project.category] : []);
    const contentBlocks = project.content || [
      ...(project.challenge ? [{ type: "text", heading: "The challenge", paragraphs: [project.challenge] }] : []),
      ...(project.impact ? [{ type: "text", heading: "The impact", paragraphs: [project.impact] }] : [])
    ];
    const metadata = [
      ["My role", project.role],
      ["Client", project.client],
      ["Team", project.team],
      ["Duration", project.duration]
    ].filter(([, value]) => value);
    const detailBlocks = contentBlocks.filter((block) => !(block.type === "image" && block.src === project.thumbnail));
    const projectLinks = `${external(links.live, "Live preview")}${external(links.code, "Source code")}`;
    const relatedProjectsMarkup = renderRelatedProjects(project);
    const projectSidebarInfo = project.placeholder || metadata.length || projectLinks
      ? `<section class="pm-project-info">
          ${project.placeholder ? `<p class="placeholder-note">Placeholder project entry — replace with real details when ready.</p>` : ""}
          ${metadata.length ? `<div class="pm-project-facts">${metadata.map(([label, value]) => `<div><p class="pm-label">${safe(label)}</p><p class="pm-desc">${safe(value)}</p></div>`).join("")}</div>` : ""}
          ${projectLinks ? `<div class="dialog-links">${projectLinks}</div>` : ""}
        </section>`
      : "";
    $("#project-dialog-title").textContent = project.title;
    const headerStack = $("#pm-header-stack");
    const projectTools = $("#project-dialog-tools");
    projectTools.innerHTML = (project.stack || []).map((item) => `<span>${safe(item)}</span>`).join("");
    headerStack.hidden = !(project.stack || []).length;
    const content = $("#project-dialog-content");
    content.dataset.projectIndex = String(index);
    content.dataset.projectSlug = projectSlug(project);
    content.innerHTML = `
      <aside class="pm-side">
        ${projectModalThumbnail(project)}
        <section class="pm-overview"><p class="pm-label">OVERVIEW</p><p class="pm-desc">${safe(project.summary || project.challenge || "")}</p></section>
        ${projectSidebarInfo}
        ${categories.length ? `<section class="pm-category-section"><p class="pm-label">CATEGORIES</p><div class="pm-tokens">${categories.map((item) => {
          const hasRelatedProject = data.projects.some((candidate) => {
            const candidateCategories = candidate.tags || (candidate.category ? [candidate.category] : []);
            return candidate !== project && candidateCategories.includes(item);
          });
          return hasRelatedProject
            ? `<button class="pm-category-filter" type="button" data-suggestion-category="${safe(item)}" aria-controls="pm-related-projects" aria-pressed="false">${safe(item)}</button>`
            : `<span class="pm-category-filter is-unavailable" title="No other projects in this category yet">${safe(item)}</span>`;
        }).join("")}</div></section>` : ""}
        ${relatedProjectsMarkup ? `<hr id="pm-related-divider" /><section class="pm-related" id="pm-related-projects">${relatedProjectsMarkup}</section>` : ""}
      </aside>
      <main class="pm-main">
        ${detailBlocks.map((block) => renderProjectBlock(block, project)).join("")}
      </main>`;
    $(".pm-copy-link", dialog).dataset.projectSlug = content.dataset.projectSlug;
    if (!dialog.open) dialog.showModal();
    const modalBody = $(".pm-scroll", dialog);
    if (modalBody) modalBody.scrollTop = 0;
  }

  function renderProjectBlock(block, project, compact = false) {
    if (!block || !block.type) return "";
    if (block.type === "text") {
      const heading = block.heading
        ? Number(block.level) === 2 ? `<h2>${safe(block.heading)}</h2>` : `<h3>${safe(block.heading)}</h3>`
        : "";
      const lead = block.lead ? `<p class="pm-lead">${safe(block.lead)}</p>` : "";
      const paragraphs = (block.paragraphs || []).map((paragraph) => `<p>${safe(paragraph)}</p>`).join("");
      const list = (block.list || []).map((item) => Array.isArray(item)
        ? `<li><strong>${safe(item[0])}</strong> ${safe(item[1])}</li>`
        : `<li>${safe(item)}</li>`).join("");
      return `<section class="${compact ? "project-card-case-block" : "pm-text"}">${heading}${lead}${paragraphs}${list ? `<ul>${list}</ul>` : ""}</section>`;
    }
    if (block.type === "list") {
      const items = block.items || block.list || [];
      const list = items.map((item) => Array.isArray(item)
        ? `<li><strong>${safe(item[0])}</strong> ${safe(item[1])}</li>`
        : `<li>${safe(item)}</li>`).join("");
      return `<section class="${compact ? "project-card-case-block" : "pm-text"}">${block.heading ? `<h3>${safe(block.heading)}</h3>` : ""}<ul>${list}</ul></section>`;
    }
    if (block.type === "metrics") {
      return `<section class="${compact ? "project-card-case-block" : "pm-text"}">${block.heading ? `<h3>${safe(block.heading)}</h3>` : ""}<dl class="case-metrics">${(block.items || []).map(({ label, value }) => `<div><dt>${safe(label)}</dt><dd>${safe(value)}</dd></div>`).join("")}</dl></section>`;
    }
    if (block.type === "gallery") {
      return `<section class="pm-text">${block.heading ? `<h3>${safe(block.heading)}</h3>` : ""}<div class="pm-gallery">${(block.items || []).map((item) => renderGalleryItem(item, project)).join("")}</div></section>`;
    }
    if (block.type === "image") {
      return renderGalleryItem(block, project);
    }
    if (compact && (block.type === "video" || block.type === "youtube")) {
      return `<p class="project-card-media-note">Video available in the full case study.</p>`;
    }
    if (block.type === "video") {
      if (!block.src) return "";
      const caption = block.caption ? `<figcaption>${safe(block.caption)}</figcaption>` : "";
      return `<figure class="pm-media"><video controls preload="metadata" aria-label="${safe(block.alt || project.title)}"><source src="${safe(block.src)}" /></video>${caption}</figure>`;
    }
    if (block.type === "youtube") return renderYoutubeVideo(block, project.title);
    if (block.type === "code") {
      const code = Array.isArray(block.code) ? block.code.join("\n") : String(block.code || "");
      return `<section class="${compact ? "project-card-case-block" : "pm-text"} pm-code">${block.label ? `<p class="pm-code-label">${safe(block.label)}</p>` : ""}<pre><code>${safe(code)}</code></pre></section>`;
    }
    return "";
  }

  function renderYoutubeVideo(block, fallbackTitle) {
    if (!block?.id || block.id === "VIDEO_ID") {
      return `<div class="pm-media-placeholder"><strong>Video coming soon</strong><span>${safe(block?.caption || fallbackTitle)}</span></div>`;
    }
    const caption = block.caption ? `<figcaption>${safe(block.caption)}</figcaption>` : "";
    const parameters = new URLSearchParams({
      autoplay: "0",
      controls: "1",
      modestbranding: "1",
      rel: "0",
      playsinline: "1"
    });
    const source = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(block.id)}?${parameters.toString()}`;
    const videoTitle = block.title || block.caption || `${fallbackTitle} video`;
    return `<figure class="pm-media pm-media-expandable"><button class="pm-media-expand" type="button" data-video-src="${safe(source)}" data-video-title="${safe(videoTitle)}" data-video-caption="${safe(block.caption || "")}" aria-label="Open ${safe(videoTitle)} in a larger player"><span aria-hidden="true">⛶</span></button><iframe class="pm-embed" src="${safe(source)}" title="${safe(videoTitle)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="encrypted-media; picture-in-picture" allowfullscreen></iframe>${caption}</figure>`;
  }

  function renderGalleryItem(item, project) {
    const title = item.title || project.title;
    const alt = item.alt || `${title} — ${item.caption || project.title}`;
    const caption = item.caption ? `<figcaption>${safe(item.caption)}</figcaption>` : "";
    const note = item.note ? `<p class="pm-note">${safe(item.note)}</p>` : "";
    if (item.placeholder || !item.src) {
      return `<figure class="pm-media pm-media-placeholder"><strong>${safe(item.placeholderLabel || alt)}</strong>${caption}${note}</figure>`;
    }
    if (item.src) {
      return `<figure class="pm-media">
        <button class="pm-image-trigger" type="button" data-image-src="${safe(item.src)}" data-image-alt="${safe(alt)}" data-image-title="${safe(title)}" data-image-caption="${safe(item.caption || "")}" aria-label="Inspect ${safe(title)} full size">
          <img src="${safe(item.src)}" alt="${safe(alt)}" loading="lazy" decoding="async" />
        </button>
        ${caption}${note}
      </figure>`;
    }
    return "";
  }

  function openImageViewer({ src, alt, title, caption }) {
    if (!src) return;
    const viewer = $("#image-viewer-dialog");
    const image = $("#image-viewer-img");
    const frame = $("#image-viewer-iframe");
    const stage = $(".image-viewer-stage", viewer);
    if (!image || !frame || !stage) return;
    resetImageZoom();
    $("#image-viewer-hint").hidden = false;
    image.hidden = false;
    frame.hidden = true;
    frame.src = "about:blank";
    frame.title = "";
    stage.classList.remove("is-media-viewer");
    image.src = src;
    image.alt = alt || title || "Expanded project visual";
    $("#image-viewer-title").textContent = title || "Project visual";
    $("#image-viewer-caption").textContent = caption || "";
    if (!viewer.open) viewer.showModal();
  }

  function openVideoViewer({ src, title, caption, inlineFrame }) {
    if (!src) return;
    const viewer = $("#image-viewer-dialog");
    const image = $("#image-viewer-img");
    const frame = $("#image-viewer-iframe");
    const stage = $(".image-viewer-stage", viewer);
    if (!image || !frame || !stage) return;
    resetImageZoom();
    $("#image-viewer-hint").hidden = true;
    image.hidden = true;
    image.removeAttribute("src");
    frame.hidden = false;
    frame.title = title || "Project video";
    frame.src = src;
    stage.classList.add("is-media-viewer");
    $("#image-viewer-title").textContent = title || "Project video";
    $("#image-viewer-caption").textContent = caption || "";
    if (inlineFrame && inlineFrame.isConnected) {
      suspendedVideoFrame = inlineFrame;
      suspendedVideoSrc = inlineFrame.getAttribute("src") || inlineFrame.src;
      inlineFrame.src = "about:blank";
    }
    if (!viewer.open) viewer.showModal();
  }

  function imageViewerIsShowingImage() {
    const viewer = $("#image-viewer-dialog");
    const image = $("#image-viewer-img");
    return viewer?.open && image && !image.hidden && Boolean(image.getAttribute("src"));
  }

  function constrainImagePan() {
    const stage = $(".image-viewer-stage");
    const image = $("#image-viewer-img");
    if (!stage || !image) return;
    const maxX = Math.max(0, (image.offsetWidth * imageZoom.scale - stage.clientWidth) / 2);
    const maxY = Math.max(0, (image.offsetHeight * imageZoom.scale - stage.clientHeight) / 2);
    imageZoom.x = Math.min(maxX, Math.max(-maxX, imageZoom.x));
    imageZoom.y = Math.min(maxY, Math.max(-maxY, imageZoom.y));
  }

  function applyImageZoom() {
    const stage = $(".image-viewer-stage");
    const image = $("#image-viewer-img");
    if (!stage || !image) return;
    constrainImagePan();
    if (imageZoom.scale === 1) {
      image.style.transform = "";
      stage.removeAttribute("data-zoomed");
      return;
    }
    image.style.transform = `translate(${imageZoom.x}px, ${imageZoom.y}px) scale(${imageZoom.scale})`;
    stage.dataset.zoomed = "true";
  }

  function resetImageZoom() {
    imageZoom.scale = 1;
    imageZoom.x = 0;
    imageZoom.y = 0;
    imageZoom.pointerId = null;
    imageZoom.dragged = false;
    window.clearTimeout(imageZoom.suppressClickTimer);
    imageZoom.suppressClick = false;
    $(".image-viewer-stage")?.classList.remove("is-dragging");
    applyImageZoom();
  }

  function setImageZoom(scale, clientX, clientY) {
    const stage = $(".image-viewer-stage");
    if (!stage) return;
    const nextScale = Math.min(4, Math.max(1, scale));
    if (nextScale === 1) {
      resetImageZoom();
      return;
    }
    const rect = stage.getBoundingClientRect();
    const pointX = clientX - rect.left - rect.width / 2;
    const pointY = clientY - rect.top - rect.height / 2;
    const imagePointX = (pointX - imageZoom.x) / imageZoom.scale;
    const imagePointY = (pointY - imageZoom.y) / imageZoom.scale;
    imageZoom.scale = nextScale;
    imageZoom.x = pointX - imagePointX * nextScale;
    imageZoom.y = pointY - imagePointY * nextScale;
    applyImageZoom();
  }

  function bindImageViewerInteractions() {
    const stage = $(".image-viewer-stage");
    if (!stage) return;

    stage.addEventListener("click", () => {
      if (!imageViewerIsShowingImage()) return;
      if (imageZoom.suppressClick) {
        imageZoom.suppressClick = false;
        window.clearTimeout(imageZoom.suppressClickTimer);
        return;
      }
      if (imageZoom.scale > 1) {
        resetImageZoom();
        return;
      }
      const rect = stage.getBoundingClientRect();
      setImageZoom(2, rect.left + rect.width / 2, rect.top + rect.height / 2);
    });

    stage.addEventListener("wheel", (event) => {
      if (!imageViewerIsShowingImage()) return;
      const nextScale = Math.min(4, Math.max(1, imageZoom.scale * (event.deltaY < 0 ? 1.2 : 1 / 1.2)));
      if (nextScale === imageZoom.scale) return;
      event.preventDefault();
      setImageZoom(nextScale, event.clientX, event.clientY);
    }, { passive: false });

    stage.addEventListener("pointerdown", (event) => {
      if (!imageViewerIsShowingImage() || imageZoom.scale === 1 || event.button !== 0) return;
      imageZoom.pointerId = event.pointerId;
      imageZoom.startX = event.clientX;
      imageZoom.startY = event.clientY;
      imageZoom.startPanX = imageZoom.x;
      imageZoom.startPanY = imageZoom.y;
      imageZoom.dragged = false;
      stage.setPointerCapture(event.pointerId);
    });

    stage.addEventListener("pointermove", (event) => {
      if (imageZoom.pointerId !== event.pointerId) return;
      const deltaX = event.clientX - imageZoom.startX;
      const deltaY = event.clientY - imageZoom.startY;
      if (Math.abs(deltaX) > 2 || Math.abs(deltaY) > 2) {
        imageZoom.dragged = true;
        stage.classList.add("is-dragging");
      }
      imageZoom.x = imageZoom.startPanX + deltaX;
      imageZoom.y = imageZoom.startPanY + deltaY;
      applyImageZoom();
    });

    const finishDrag = (event) => {
      if (imageZoom.pointerId !== event.pointerId) return;
      if (stage.hasPointerCapture(event.pointerId)) stage.releasePointerCapture(event.pointerId);
      imageZoom.pointerId = null;
      stage.classList.remove("is-dragging");
      if (imageZoom.dragged) {
        imageZoom.suppressClick = true;
        window.clearTimeout(imageZoom.suppressClickTimer);
        imageZoom.suppressClickTimer = window.setTimeout(() => { imageZoom.suppressClick = false; }, 250);
      }
    };
    stage.addEventListener("pointerup", finishDrag);
    stage.addEventListener("pointercancel", finishDrag);
  }

  function openProjectFromHash() {
    const match = location.hash.match(/^#\/projects\/.+-(\d+)$/);
    if (!match) return;
    const id = Number(match[1]);
    const index = data.projects.findIndex((item) => item.id === id);
    if (index >= 0) openProjectByIndex(index);
  }

  function bindProjectCardInteractions(root = document) {
    root.querySelectorAll("[data-project]").forEach((card) => {
      if (card.dataset.projectInteractionsBound) return;
      card.dataset.projectInteractionsBound = "true";
      const viewport = $(".project-card-scroll-viewport", card);
      if (viewport) {
        let frame = 0;
        let startTimer = 0;
        let resumeTimer = 0;
        let lastFrameTime = 0;
        let autoScrollPosition = 0;
        let direction = 1;
        let pausedUntil = 0;
        let lastProgrammaticScrollTop = viewport.scrollTop;
        let active = false;
        const mode = $("[data-scroll-mode]", card);

        const stopAutoScroll = () => {
          if (frame) window.cancelAnimationFrame(frame);
          frame = 0;
          lastFrameTime = 0;
        };
        const updateMode = (manual) => {
          if (mode) mode.textContent = manual ? "MANUAL" : "AUTO";
          card.classList.toggle("is-manual-scrolling", manual);
        };
        const startAutoScroll = () => {
          if (!active || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
          autoScrollPosition = viewport.scrollTop;
          lastProgrammaticScrollTop = viewport.scrollTop;
          updateMode(false);
          card.classList.add("is-auto-scrolling");
          const tick = (time) => {
            if (!active || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
              stopAutoScroll();
              return;
            }
            if (!lastFrameTime) lastFrameTime = time;
            const elapsed = Math.min(100, time - lastFrameTime) / 1000;
            lastFrameTime = time;
            const limit = viewport.scrollHeight - viewport.clientHeight;
            if (time >= pausedUntil && limit > 0) {
              const nextPosition = autoScrollPosition + direction * 58 * elapsed;
              if (direction > 0 && nextPosition >= limit) {
                autoScrollPosition = limit;
                direction = -1;
                pausedUntil = time + 900;
              } else if (direction < 0 && nextPosition <= 0) {
                autoScrollPosition = 0;
                direction = 1;
                pausedUntil = time + 700;
              } else {
                autoScrollPosition = nextPosition;
              }
              viewport.scrollTop = autoScrollPosition;
              lastProgrammaticScrollTop = viewport.scrollTop;
            }
            frame = window.requestAnimationFrame(tick);
          };
          frame = window.requestAnimationFrame(tick);
        };
        const activate = () => {
          if (!canHoverSwitchTheme()) return;
          if (active) return;
          active = true;
          card.classList.add("is-previewing");
          updateMode(false);
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
          window.clearTimeout(startTimer);
          startTimer = window.setTimeout(startAutoScroll, 380);
        };
        const reset = () => {
          if (card.matches(":hover") || card.contains(document.activeElement)) return;
          active = false;
          window.clearTimeout(startTimer);
          window.clearTimeout(resumeTimer);
          stopAutoScroll();
          card.classList.remove("is-previewing", "is-auto-scrolling");
          updateMode(false);
        };
        const yieldToUser = () => {
          if (!active || !window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches) return;
          stopAutoScroll();
          window.clearTimeout(startTimer);
          autoScrollPosition = viewport.scrollTop;
          lastProgrammaticScrollTop = viewport.scrollTop;
          card.classList.remove("is-auto-scrolling");
          updateMode(true);
          window.clearTimeout(resumeTimer);
          resumeTimer = window.setTimeout(() => {
            if (!active || (!card.matches(":hover") && !card.contains(document.activeElement))) return;
            startAutoScroll();
          }, 2400);
        };

        card.addEventListener("mouseenter", activate);
        card.addEventListener("mouseleave", reset);
        card.addEventListener("focusin", activate);
        card.addEventListener("focusout", () => window.setTimeout(reset, 0));
        viewport.addEventListener("wheel", yieldToUser, { passive: true });
        viewport.addEventListener("touchstart", yieldToUser, { passive: true });
        viewport.addEventListener("touchmove", yieldToUser, { passive: true });
        viewport.addEventListener("pointerdown", yieldToUser);
        viewport.addEventListener("keydown", (event) => {
          if (["ArrowDown", "ArrowUp", "PageDown", "PageUp", "Home", "End", " "].includes(event.key)) {
            yieldToUser();
          }
        });
        viewport.addEventListener("scroll", () => {
          const delta = Math.abs(viewport.scrollTop - lastProgrammaticScrollTop);
          if (!card.classList.contains("is-manual-scrolling") && delta > 3) yieldToUser();
          lastProgrammaticScrollTop = viewport.scrollTop;
        }, { passive: true });
      }

      const open = (event) => {
        if (event.target.closest("a")) return;
        if (event.type === "keydown" && event.target.closest(".project-card-viewport") && event.key !== "Enter") return;
        openProjectByIndex(Number(card.dataset.project));
      };
      card.addEventListener("click", open);
      card.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") {
          if (event.key === " " && event.target.closest(".project-card-viewport")) return;
          event.preventDefault();
          open(event);
        }
      });
    });
  }

  function bindPageInteractions() {
    document.querySelectorAll("[data-theme-choice]").forEach((button) => {
      button.addEventListener("click", () => {
        window.clearTimeout(themeHoverTimer);
        setTheme(button.dataset.themeChoice, { persist: true });
      });
      button.addEventListener("mouseenter", () => {
        if (!canHoverSwitchTheme()) return;
        const hoveredTheme = button.dataset.themeChoice;
        if (!hoveredTheme || hoveredTheme === document.documentElement.dataset.theme) return;
        window.clearTimeout(themeHoverTimer);
        themeHoverTimer = window.setTimeout(() => {
          if (canHoverSwitchTheme() && button.matches(":hover")) {
            setTheme(hoveredTheme, { persist: true });
          }
        }, 120);
      });
      button.addEventListener("mouseleave", () => {
        window.clearTimeout(themeHoverTimer);
      });
    });

    document.querySelectorAll("[data-project-tag-filter]").forEach((button) => {
      button.addEventListener("click", () => {
        activeProjectTag = button.dataset.projectTagFilter || "all";
        document.querySelectorAll("[data-project-tag-filter]").forEach((item) => {
          const selected = item === button;
          item.classList.toggle("active", selected);
          item.classList.toggle("is-active", selected);
          item.setAttribute("aria-pressed", String(selected));
        });
        applyProjectListingFilters();
        updateScrollEffects();
      });
    });

    bindProjectCardInteractions();

    const portraitButton = $("[data-portrait-menu]");
    const portraitMenu = $("#portrait-menu");
    if (portraitButton && portraitMenu) {
      portraitButton.addEventListener("click", (event) => {
        event.stopPropagation();
        const portrait = portraitButton.closest(".identity-portrait");
        const open = portrait.classList.toggle("menu-open");
        portraitButton.setAttribute("aria-expanded", String(open));
      });
    }

    document.querySelectorAll("[data-copy-email]").forEach((copyButton) => {
      copyButton.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(copyButton.dataset.copyEmail || data.person.email);
          copyButton.textContent = "Copied";
          window.setTimeout(() => { copyButton.textContent = "Copy"; }, 1800);
        } catch {
          copyButton.textContent = "Select email";
        }
      });
    });

    const form = $("[data-contact-form]");
    if (form) {
      form.addEventListener("submit", (event) => {
        event.preventDefault();
        const formData = new FormData(form);
        const name = String(formData.get("name") || "").trim();
        const email = String(formData.get("email") || "").trim();
        const message = String(formData.get("message") || "").trim();
        const status = $("[data-contact-status]", form);
        if (!name || !email || !message) {
          status.textContent = "Please complete your name, email, and message before opening your email client.";
          return;
        }
        const subject = encodeURIComponent(`Portfolio inquiry from ${name}`);
        const body = encodeURIComponent(`Name: ${name}\\nEmail: ${email}\\n\\n${message}`);
        status.textContent = "Opening your email client with your note prefilled...";
        window.location.href = `mailto:${encodeURIComponent(data.person.email)}?subject=${subject}&body=${body}`;
      });
    }
  }

  function startAboutHeadingTyping(heading) {
    window.clearTimeout(aboutTypingTimer);
    const generation = ++aboutTypingGeneration;
    const text = heading.dataset.headingText || heading.textContent;
    heading.setAttribute("aria-label", text);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      heading.textContent = text;
      return;
    }

    let characterIndex = 0;
    heading.textContent = "";
    const type = () => {
      if (!heading.isConnected || generation !== aboutTypingGeneration) return;
      characterIndex += 1;
      heading.textContent = text.slice(0, characterIndex);
      if (characterIndex < text.length) {
        aboutTypingTimer = window.setTimeout(type, 36);
      }
    };
    aboutTypingTimer = window.setTimeout(type, 70);
  }

  function animateAboutCopy(copy) {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    copy.classList.remove("about-copy-arriving");
    void copy.offsetWidth;
    copy.classList.add("about-copy-arriving");
    copy.addEventListener("animationend", () => copy.classList.remove("about-copy-arriving"), { once: true });
  }

  function startRoleTyping() {
    const target = $("[data-role-typing]");
    if (!target) return;
    window.clearTimeout(typingTimer);
    const roleText = focusProfile(displayedProjectTheme()).roles.join("\n");
    target.setAttribute("aria-label", roleText.replace(/\n/g, " · "));
    target.textContent = "";
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      target.textContent = roleText;
      return;
    }
    if (!roleText) return;
    let characterIndex = 0;
    const type = () => {
      characterIndex += 1;
      target.textContent = roleText.slice(0, characterIndex);
      if (characterIndex < roleText.length) typingTimer = window.setTimeout(type, 42);
    };
    typingTimer = window.setTimeout(type, 180);
  }

  function bindGlobalEvents() {
    const menuToggle = $(".menu-toggle");
    const mobileNav = $(".mobile-nav");
    const setMobileNavOpen = (open) => {
      mobileNav.classList.toggle("open", open);
      menuToggle.innerHTML = icon(open ? "close" : "menu");
      menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
      menuToggle.setAttribute("aria-expanded", String(open));
    };
    menuToggle.addEventListener("click", () => {
      setMobileNavOpen(!mobileNav.classList.contains("open"));
    });

    mobileNav.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => setMobileNavOpen(false)));

    document.addEventListener("click", (event) => {
      const portraitMenu = $("#portrait-menu");
      const portraitButton = $("[data-portrait-menu]");
      const portrait = portraitButton?.closest(".identity-portrait");
      if (portraitMenu && portrait?.classList.contains("menu-open") && !event.target.closest(".identity-portrait")) {
        portrait.classList.remove("menu-open");
        portraitButton?.setAttribute("aria-expanded", "false");
      }
      if (!event.target.closest(".mobile-nav, .menu-toggle")) setMobileNavOpen(false);
    });

    const commandDialog = $("#command-dialog");
    const commandTrigger = $(".command-trigger");
    const openCommand = () => {
      $("#command-list").innerHTML = enabledPages().map((page) => `<a class="command-item" href="#/${page.id}"><span class="command-item-label"><small class="command-item-icon">${page.icon}</small><strong>${safe(page.label)}</strong></span><span class="command-item-route mono">/${page.id}</span></a>`).join("");
      if (!commandDialog.open) commandDialog.showModal();
      commandTrigger.setAttribute("aria-expanded", "true");
      $("#command-list a")?.focus();
    };

    commandTrigger.addEventListener("click", openCommand);
    commandDialog.addEventListener("close", () => commandTrigger.setAttribute("aria-expanded", "false"));
    commandDialog.addEventListener("click", (event) => {
      if (event.target === commandDialog) commandDialog.close();
    });
    $("#command-list").addEventListener("click", (event) => {
      if (event.target.closest("a")) commandDialog.close();
    });

    document.querySelectorAll("[data-close-dialog]").forEach((button) => {
      button.addEventListener("click", () => button.closest("dialog")?.close());
    });
    bindImageViewerInteractions();

    document.addEventListener("click", async (event) => {
      const copyProjectLink = event.target.closest("[data-copy-project-link]");
      if (copyProjectLink) {
        const status = $(".pm-copy-status", copyProjectLink.parentElement);
        const url = projectLink(copyProjectLink.dataset.projectSlug);
        try {
          if (!navigator.clipboard?.writeText) throw new Error("Clipboard access is unavailable.");
          await navigator.clipboard.writeText(url);
          status.textContent = "Link copied.";
        } catch (error) {
          console.error("Could not copy project link:", error);
          status.textContent = `Copy failed. Copy this URL: ${url}`;
        }
        return;
      }

      const relatedProject = event.target.closest("[data-related-project]");
      if (relatedProject) {
        event.preventDefault();
        openProjectByIndex(Number(relatedProject.dataset.relatedProject));
        return;
      }

      const categoryFilter = event.target.closest("[data-suggestion-category]");
      if (categoryFilter) {
        event.preventDefault();
        const wasSelected = categoryFilter.getAttribute("aria-pressed") === "true";
        const content = $("#project-dialog-content");
        const index = Number(content.dataset.projectIndex);
        const currentProject = index < 0
          ? projectsForTheme(displayedProjectTheme()).find((item) => item.index === index)?.project
          : data.projects[index];
        content.querySelectorAll("[data-suggestion-category]").forEach((button) => {
          const selected = button === categoryFilter && !wasSelected;
          button.setAttribute("aria-pressed", String(selected));
          button.classList.toggle("is-active", selected);
        });
        const relatedSection = $("#pm-related-projects");
        if (relatedSection && currentProject) {
          const relatedMarkup = renderRelatedProjects(currentProject, wasSelected ? "" : categoryFilter.dataset.suggestionCategory);
          relatedSection.innerHTML = relatedMarkup;
          const divider = $("#pm-related-divider");
          if (divider) divider.hidden = !relatedMarkup;
        }
        return;
      }

      const videoButton = event.target.closest("[data-video-src]");
      if (videoButton) {
        event.preventDefault();
        openVideoViewer({
          src: videoButton.dataset.videoSrc,
          title: videoButton.dataset.videoTitle,
          caption: videoButton.dataset.videoCaption,
          inlineFrame: videoButton.closest(".pm-media")?.querySelector("iframe")
        });
        return;
      }

      const imageButton = event.target.closest("[data-image-src]");
      if (!imageButton || !imageButton.closest("#project-dialog-content")) return;
      event.preventDefault();
      openImageViewer({
        src: imageButton.dataset.imageSrc,
        alt: imageButton.dataset.imageAlt,
        title: imageButton.dataset.imageTitle,
        caption: imageButton.dataset.imageCaption
      });
    });

    $("#project-dialog").addEventListener("close", () => {
      if (location.hash.startsWith("#/projects/")) history.replaceState(null, "", "#/projects");
      $("#project-dialog-content").replaceChildren();
    });

    $("#image-viewer-dialog").addEventListener("close", () => {
      const image = $("#image-viewer-img");
      if (image) {
        image.removeAttribute("src");
        image.alt = "";
        image.hidden = false;
      }
      resetImageZoom();
      $("#image-viewer-hint").hidden = false;
      const frame = $("#image-viewer-iframe");
      if (frame) {
        frame.src = "about:blank";
        frame.title = "";
        frame.hidden = true;
      }
      $(".image-viewer-stage").classList.remove("is-media-viewer");
      if (suspendedVideoFrame && suspendedVideoFrame.isConnected && suspendedVideoSrc) {
        suspendedVideoFrame.src = suspendedVideoSrc;
      }
      suspendedVideoFrame = null;
      suspendedVideoSrc = "";
    });

    document.addEventListener("keydown", (event) => {
      const activeElement = document.activeElement;
      const isEditing = activeElement.isContentEditable || /INPUT|TEXTAREA|SELECT/.test(activeElement.tagName);
      if (event.key === "/" && !event.ctrlKey && !event.metaKey && !event.altKey && !isEditing && !commandDialog.open) {
        event.preventDefault();
        openCommand();
      }
      if (event.key === "Escape") {
        if (commandDialog.open) {
          event.preventDefault();
          commandDialog.close();
        }
        $("[data-portrait-menu]")?.closest(".identity-portrait")?.classList.remove("menu-open");
        $("[data-portrait-menu]")?.setAttribute("aria-expanded", "false");
        setMobileNavOpen(false);
      }
    });

    window.addEventListener("scroll", updateScrollEffects, { passive: true });
    window.addEventListener("resize", () => {
      const isDesktop = window.matchMedia("(min-width: 1024px)").matches;
      const crossedBreakpoint = isDesktop !== lastDesktop;
      lastDesktop = isDesktop;
      if (!window.matchMedia("(max-width: 900px)").matches) setMobileNavOpen(false);
      if (crossedBreakpoint) {
        setTheme(committedTheme, { persist: false });
      }
      updateHomePanelAccessibility();
      observeSectionTones();
      updateScrollEffects();
    }, { passive: true });
    window.addEventListener("hashchange", renderRoute);
  }

  function updateScrollEffects() {
    const scrollTop = window.scrollY || window.pageYOffset || 0;
    const docHeight = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const progress = Math.min(1, Math.max(0, scrollTop / docHeight));
    document.documentElement.style.setProperty("--scroll-progress", progress.toFixed(4));
    const header = $("#site-header");
    if (header) header.classList.toggle("is-scrolled", scrollTop > 18);
  }

  function init() {
    let savedTheme = "featured";
    try {
      const stored = localStorage.getItem("portfolio-theme");
      if (stored && themeNames[stored]) savedTheme = stored;
    } catch {}
    committedTheme = savedTheme;
    const initialTheme = savedTheme;
    document.documentElement.dataset.theme = initialTheme;
    document.body.dataset.theme = initialTheme;
    renderShell();
    bindGlobalEvents();
    renderRoute();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init, { once: true });
  } else {
    init();
  }
})();