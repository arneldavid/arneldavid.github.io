/*
  ╔══════════════════════════════════════════════════════════════════════╗
  ║  EDIT THIS FILE TO PERSONALIZE THE PORTFOLIO.                        ║
  ║  To hide a page: change enabled: true to enabled: false.             ║
  ║  To add a page: add another item to the pages list, then add content ║
  ║  for its type below. Supported types: home, experience, projects,    ║
  ║  credentials, contact.                                               ║
  ╚══════════════════════════════════════════════════════════════════════╝
*/

window.PORTFOLIO = {
  person: {
    name: "Arnel David",
    shortName: "AD",
    role: "IT / Developer · Automation Expert · Software Engineer",
    location: "Philippines · Available for remote work",
    email: "nhel06435@gmail.com",
    secondaryEmail: "nheldavid116@gmail.com",
    availability: "Open to opportunities",
    portrait: "assets/images/portrait.jpg",
    intro: "I bring together IT, software development, AI, automation, data, and design to solve practical problems and make work clearer.",
    about: "My work spans systems setup and support, web and desktop software, browser extensions, AI workflows, automation, data and dashboards, and graphic design. I connect people, tools, and information to deliver useful, maintainable solutions.",
    resumeUrl: "",
    links: {
      github: "https://github.com/arneldavid",
      linkedin: "https://www.linkedin.com/in/arneldavid/",
      whatsapp: "https://wa.me/639183912822?text=Hello%20Arnel%2C%20I%20saw%20your%20portfolio.",
      facebook: "https://www.facebook.com/nel.ar88",
      instagram: "https://www.instagram.com/nel_ar88/",
      youtube: "https://www.youtube.com/@creativecave88",
      telegram: "https://t.me/nheldavid116"
    }
  },

  professionalProfiles: {
    featured: {
      label: "IT / Developer",
      roles: ["IT / Developer", "Automation Expert", "Software Engineer"],
      intro: "I bring together IT, software development, AI, workflow automation, data management, and digital design to solve practical problems and make work clearer.",
      aboutHeading: "Technology, from support to software.",
      about: "My work spans systems setup and support, web and desktop software, browser extensions, AI workflows, automation, data and dashboards, and graphic design. I connect people, tools, and information to deliver useful, maintainable solutions."
    },
    automation: {
      label: "Automation Expert",
      roles: ["Automation Expert", "Workflow Architect", "Integration Developer"],
      intro: "I design dependable workflows that connect tools, reduce repetitive tasks, and keep teams moving—from lead routing and notifications to data sync and content operations.",
      aboutHeading: "Less busywork. Better-connected systems.",
      about: "I design automations that move information between tools, reduce repetitive work, and keep teams in sync. From notifications and data pipelines to multi-step business workflows, I focus on practical systems that are clear to maintain."
    },
    "apps-extensions": {
      label: "Software Engineer",
      roles: ["Software Engineer", "Full-Stack Developer", "Product Engineer"],
      intro: "I build user-focused web apps, desktop tools, and browser extensions—from interfaces and backend integrations through to data and deployment.",
      aboutHeading: "Software shaped around people.",
      about: "I build web applications and browser tools that make everyday tasks simpler. I work across interfaces, APIs, and data so a product feels cohesive from the first interaction to the underlying workflow."
    },
    "data-airtable": {
      label: "Data Analyst",
      roles: ["Data Analyst", "Data Operations Analyst", "Reporting Developer"],
      intro: "I turn operational and marketing data into structured systems, clear dashboards, and useful reports that help teams make informed decisions.",
      aboutHeading: "Turning scattered data into clear decisions.",
      about: "I organize business data into useful systems, dashboards, and reports. My work spans Airtable and SQL data models, platform integrations, and reporting that helps teams see what is happening and what to do next."
    },
    "ai-systems": {
      label: "AI Practitioner",
      roles: ["AI Practitioner", "LLM Integration Developer", "Applied AI Builder"],
      intro: "I develop applied AI workflows that combine language models, APIs, and human review to support research, content, and decision-making.",
      aboutHeading: "Practical AI, built for real work.",
      about: "I build useful AI workflows that turn research, content, and repetitive tasks into reliable processes. My work combines language models, APIs, and human review so teams can use AI with more clarity and control."
    },
    "content-design": {
      label: "Graphic Artist",
      roles: ["Graphic Artist", "Visual Designer", "Digital Illustrator"],
      intro: "I create visual identities, campaign graphics, and digital illustrations that make ideas clear, distinctive, and memorable.",
      aboutHeading: "Visuals with a clear point of view.",
      about: "I create graphic design and digital illustration that give ideas a distinctive visual voice. From campaign assets to character-led artwork, I balance expressive craft with a clear purpose and consistent visual language."
    }
  },

  /* Change the order, label, icon, or enabled state of your navigation here. */
  pages: [
    { id: "home", label: "Home", icon: "⌂", type: "home", enabled: true },
    { id: "projects", label: "Projects", icon: "◈", type: "projects", enabled: true },
    { id: "experience", label: "Experience", icon: "↗", type: "experience", enabled: true },
    { id: "credentials", label: "Credentials", icon: "✦", type: "credentials", enabled: true },
    { id: "contact", label: "Contact", icon: "@", type: "contact", enabled: true }
  ],

  skillGroups: [
    { name: "Automation", items: ["n8n", "Make", "Zapier", "Google Apps Script"] },
    { name: "AI & Integrations", items: ["AI Agents", "OpenAI API", "REST APIs", "Webhooks"] },
    { name: "Development", items: ["JavaScript", "TypeScript", "Python", "React", "Node.js"] },
    { name: "Data, Platforms & SEO", items: ["Airtable", "SQL", "Google Looker Studio", "Docker", "GitHub", "Technical SEO"] }
  ],

  /*
   * Use the SEO Workflow Automation Suite and AAI Scanner entries as templates.
   * Projects can have multiple category tags and a distinct mark for the card.
   * Each project needs a unique numeric `id`. featuredProjectIdsByTheme below
   * controls homepage cards; projectsPageFeaturedProjectIdsByTheme independently
   * controls the Projects page.
   * Optional project metadata: role, client, team, duration.
   * Add `content` to replace the default Challenge/Impact sections. Block types:
   * text: heading, optional level (2 or 3), paragraphs, lead, list (strings or [label, detail])
   * image: src, optional alt/caption; set placeholder: true until the file exists
   * video: optional self-hosted video file with src
   * youtube: id (replace "VIDEO_ID" with the video's 11-character ID), optional caption
   * code: optional label and code
   * Optional card screenshot: thumbnail path and thumbnailAlt description.
   * `thumbnail` is the standard 800x520 image for project cards and modals.
   * `thumbnailCompact` is an optional 320x520 image for compact homepage cards;
   * leave it empty to reuse `thumbnail`.
   * Projects without a thumbnail show a styled gradient screenshot placeholder.
   * Use paths relative to this portfolio, e.g. assets/images/Projects/project-name/screen.webp.
   * thumbnail sizes: 800x520 (standard), 320x520 (compact), 1600x1040 (modal), 400x260 (social media).
   * Keep titles under 60 characters and summaries between 400 and 500 characters.
   */
  featuredProjectIdsByTheme: {
    // Homepage only: "all" controls All, and only the first four IDs are shown.
    // Use the visible button names: all, automation, softwares,
    // dataManagement, aiSystems, graphicsAndDesigns.
    all: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    automation: [8, 5, 11, 3],
    softwares: [2, 3, 1, 4],
    dataManagement: [10, 4, 6, 3],
    aiSystems: [1, 5, 8, 9],
    graphicsAndDesigns: [12, 10, 2, 6]
  },
  projectsPageFeaturedProjectIdsByTheme: {
    // Projects page only: every ID in each list is shown; there is no four-card limit.
    all: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12],
    automation: [8, 3, 10, 11, 5, 6, 7, 2, 9],
    softwares: [2, 3, 4, 10, 6, 1],
    dataManagement: [2, 3, 10, 1, 4, 6, 11,],
    aiSystems: [1, 3, 5, 9, 8, ],
    graphicsAndDesigns: [12, 10, 2, 1]
  },
  projects: [

{
      id: 1,
      title: "DigiPulse | AI Search Visibility Analytics",
      tags: ["SaaS Platform", "Softwares", "AI Systems", "Analytics", "Data Management", "Automation", "Market Research"],
      theme: "ai-systems",
      mark: "△",
      thumbnail: "assets/images/Projects/DigiPulse/thumbnail.webp",
      thumbnailCompact: "assets/images/Projects/DigiPulse/thumbnail-compact.webp",
      thumbnailAlt: "DigiPulse brand profiles dashboard",
      role: "Developer",
      summary: "An AI search visibility analytics platform built for marketing agencies, brand managers, PR teams and small to medium sized businesses. Users define a brand, create relevant queries, run analyses across selected AI providers, and review how visibility changes over time. The platform gives teams a clear picture of where their brand appears in AI generated results so they can adjust strategy with real data instead of guesswork.",
      challenge: "Traditional search analytics do not show whether a brand appears in AI-generated recommendations, where it ranks, or which competitors are mentioned alongside it.",
      impact: "Makes AI search visibility measurable with repeatable multi-provider analysis, visibility metrics and historical tracking.",
      content: [
        { type: "text", heading: "Project overview", level: 2, paragraphs: [
          "DigiPulse is an AI search visibility analytics platform that helps businesses understand how their brands appear in answers generated by AI assistants such as ChatGPT, Claude, and Gemini. It tracks brand mentions, ranking positions, competitors, and share of voice across providers, then presents the results as actionable insights and historical visibility metrics."
        ] },
        { type: "image", src: "assets/images/Projects/DigiPulse/Digipulse.webp", alt: "DigiPulse brand profiles dashboard", caption: "DigiPulse brand profiles dashboard" },

        { type: "text", heading: "The problem it solves", paragraphs: [
          "More customers are using AI assistants to research products, services, and businesses. Traditional search analytics do not show whether a brand appears in AI-generated recommendations, where it ranks, or which competitors are mentioned alongside it.",
          "DigiPulse makes this emerging channel measurable. It automates repeatable analysis across queries and providers, organizes the resulting mentions, and gives teams a way to track changes across sessions."
        ] },
        { type: "text", heading: "Key innovations", list: [
          ["Cross-provider analysis", "run the same query set across multiple configured AI providers and models"],
          ["Brand-aware query generation", "generate natural-language queries using a brand's description, industry, location, language, and custom keywords"],
          ["Transparent visibility metrics", "summarize brand mentions, average position, share of voice, and competitor activity"],
          ["Real-time analysis progress", "follow the active query, provider, attempt, elapsed time, and completion estimate while a session runs"],
          ["Website-based brand setup", "scan a company website to prefill brand details, descriptions, variations, industry, business model, and logo"],
          ["Historical performance tracking", "compare sessions over time and review trends by brand, date range, and provider"]
        ] },

        { type: "text", heading: "See it in action", level: 2, paragraphs: [
          "From website scan and query setup to multi-provider analysis and historical visibility reporting, DigiPulse gives teams a complete workflow for measuring their brand's presence in AI answers."
        ] },
        { type: "youtube", id: "weaumZUagEg", caption: "Checking A Brand's Standing Across AI Models" },

        { type: "text", heading: "Core features and functionality", level: 2 },

        { type: "text", heading: "1. Brand profile management", paragraphs: [
          "Users can create and manage profiles for the brands they monitor. A profile includes a brand name, website domain, description, product or service details, logo, and known name variations."
        ] },
        { type: "youtube", id: "X-iGBejwncM", caption: "Input your Brand and the App will Automatically search the web for its Information." },
        { type: "text", paragraphs: [
          "The website scanning flow can extract company metadata and content for brand and logo information, and can use a favicon fallback when a high-quality logo is unavailable. Brand insights can also include detected language, location, industry, and business model to make later analysis more relevant."
        ] },

        { type: "text", heading: "2. Analysis setup and query management", paragraphs: [
          "Each analysis session is linked to a brand profile and can have its own queries, selected AI providers, and attempts per query."
        ] },
        { type: "image", src: "assets/images/Projects/DigiPulse/Analysis setup and query management.webp", alt: "Analysis setup and query management", caption: "" },
        { type: "text", lead: "Query options include:", list: [
          ["AI-generated queries", "create a selected number of questions informed by brand context and custom keywords"],
          ["Industry templates", "select relevant questions from a categorized library"],
          ["Query optimizer", "refine a user-written query for AI search analysis"],
          ["Saved queries", "reuse questions saved from previous work"],
          ["Custom queries and keywords", "add and manage queries and supporting terms directly"],
          ["Smart query options", "apply language or geographic focus when those settings are available for a brand"]
        ] },
        { type: "text", paragraphs: [
          "Users can save analysis configurations and load them again to repeat or adapt a previous setup."
        ] },

        { type: "text", heading: "3. Multi-provider analysis", paragraphs: [
          "DigiPulse uses a provider abstraction so analysis can work with configured services such as OpenAI, Anthropic Claude, Google Gemini, Groq, and others. Available providers and models are managed through the admin configuration, allowing the selection shown to users to follow current system settings.",
          "An analysis session processes its query set using the selected providers and configured attempt count. A fallback strategy can retry through another available AI provider when a provider call fails."
        ] },
        { type: "image", src: "assets/images/Projects/DigiPulse/Multi-provider analysis.webp", alt: "Multi-provider analysis", caption: "List of available AI providers and their configurations" },

        { type: "text", heading: "4. Real-time progress tracking" },
        { type: "youtube", id: "2EIUvkM6x34", caption: "live progress Tracking in mobile app" },
        { type: "text", lead: "During a running session, the interface can show:", list: [
          "The current query and its position in the queue",
          "The active provider and attempt number",
          "Overall completion progress",
          "Elapsed time and estimated remaining time",
          "Rotating educational tips about AI search visibility"
        ] },
        { type: "text", paragraphs: [
          "Users can stop an active analysis, and the session records its state and progress for the results workflow."
        ] },

        { type: "text", heading: "5. Results and visibility metrics" },

        { type: "image", src: "assets/images/Projects/DigiPulse/DigiPulse-query-explorer-raw-response.webp", alt: "DigiPulse Query Explorer showing one query with 14 mentions across 4 AI providers, with the raw AI response expanded and brand cards for Time Etc, Belay and Fancy Hands", caption: "Query Explorer: a single query with its mentions across four providers, the raw AI response, and the brands it surfaced" },
        { type: "image", src: "assets/images/Projects/DigiPulse/DigiPulse-query-explorer-provider-comparison.webp", alt: "DigiPulse Query Explorer showing a query with 18 mentions, provider tabs for Google, Groq, Anthropic and OpenAI, and ranked brand cards with relevance, scope and key strengths", caption: "Switching between providers to compare which brands each AI model recommends, with relevance, scope and key strengths per brand" },
        { type: "image", src: "assets/images/Projects/DigiPulse/DigiPulse-brand-intelligence-cards.webp", alt: "DigiPulse Brand Intelligence view showing 22 brands analyzed, with brand cards listing mentions, average position, relevance, sentiment and top strengths", caption: "Brand Intelligence: every brand found across the analysis, with mentions, average position, relevance and top strengths" },

        { type: "text", lead: "The results view summarizes an analysis session with:", list: [
          ["Share of Voice (SoV)", "the brand's share of measured mentions relative to the tracked set"],
          ["Average position", "the brand's average position in AI responses where it appears"],
          ["Mentions total", "counts for all detected mentions and the client brand"],
          ["Competitor comparison", "competitor mention counts and share"],
          ["Detailed mentions", "query, AI provider, mentioned brand, position, description, and related response details"]
        ] },
        { type: "text", paragraphs: [
          "These views help teams inspect both headline performance and the responses behind each measurement."
        ] },

        { type: "text", heading: "6. Performance dashboard and alerts", paragraphs: [
          "The performance dashboard organizes past sessions into a historical view. Users can filter by brand, date range, and provider, then review trends in share of voice, average position, total mentions, and visibility score."
        ] },
        { type: "image", src: "assets/images/Projects/DigiPulse/DigiPulse_Performance_Dashboard.webp", alt: "performance dashboard charts and alert rules", caption: "Performance Dashboard and Alert Rules" },
        { type: "text", paragraphs: [
          "Alert rules can notify users when selected metrics cross a configured threshold, such as a decrease in share of voice or the appearance of a new competitor. Reports and historical data can be exported for sharing and further review."
        ] },

        { type: "text", heading: "7. Administration and system configuration" },
        { type: "text", lead: "Administrative tools support platform operations, including:", list: [
          "User lookup and analysis quota management",
          "AI provider and model availability, ordering, and display configuration",
          "Educational content used during analysis",
          "Mention taxonomy and data management",
          "Analysis data archiving and maintenance",
          "Documentation content management"
        ] },

        { type: "text", heading: "Technical architecture", level: 2 },
        { type: "text", lead: "Frontend", list: [
          "React with TypeScript",
          "Tailwind CSS and shadcn/ui components",
          "Lucide icons",
          "Recharts for performance visualizations",
          "Feature-based organization for brands, analysis, results, dashboard, performance, and administration"
        ] },
        { type: "text", lead: "Backend and integrations", list: [
          "Node.js API services",
          "PostgreSQL with Prisma ORM",
          "JWT authentication and Google OAuth",
          "Abstracted integrations for AI providers",
          "WebSockets for live analysis progress",
          "S3-compatible storage for persistent assets, with temporary local storage for uploads"
        ] },
        { type: "text", heading: "Architecture decisions", list: [
          ["Feature-based modules", "keep each product area's UI, hooks, and services organized together"],
          ["Provider abstraction", "use a shared interface and provider-specific implementations to make AI services configurable and replaceable"],
          ["Repository pattern", "encapsulate data access for core entities such as users, brand profiles, and analysis sessions"],
          ["Dependency injection", "pass database and AI dependencies into service functions to support modularity and testing"],
          ["Event-driven progress updates", "push analysis state to the interface as work proceeds"],
          ["Relational data model", "connect users, brand profiles, sessions, mentions, saved queries, configurations, alerts, and notifications"]
        ] },

        { type: "text", heading: "User experience and accessibility", level: 2, paragraphs: [
          "DigiPulse is designed around a consistent component system and responsive layouts for mobile and desktop. Forms provide inline validation, asynchronous work has visible loading and error states, and empty states guide users toward the next action."
        ] },
        { type: "image", src: "assets/images/Projects/DigiPulse/DigiPulse-mobile-accessibility.webp", alt: "DigiPulse on a mobile device showing the responsive layout and accessibility features, including clear labels, readable contrast and touch-friendly controls", caption: "DigiPulse on mobile: a responsive layout with accessible labels, readable contrast and touch-friendly controls" },
        { type: "text", paragraphs: [
          "The interface targets WCAG AA accessibility practices through semantic markup, keyboard navigation, focus management, sufficient contrast, descriptive labels, and screen-reader support. Analysis progress and complex metrics are accompanied by explanatory feedback so users can understand what the platform is measuring."
        ] },

        { type: "text", heading: "Security, reliability and performance", level: 2, list: [
          "Server-side validation for API inputs",
          "JWT validation and role-based access control for protected features",
          "Secure handling of provider credentials and environment secrets",
          "Rate limiting, quotas, retries, and backoff for provider requests",
          "Error boundaries and centralized error logging",
          "Cached and efficient data retrieval for dashboards and reports",
          "Route-level code splitting and optimized asset loading"
        ] },

        { type: "text", heading: "Use cases", level: 2, list: [
          ["Brand visibility monitoring", "check whether a brand appears in AI-generated answers relevant to customer questions"],
          ["Competitive analysis", "compare brand mentions and positions with competing businesses"],
          ["Agency reporting", "track AI search presence for multiple clients and communicate changes over time"],
          ["Content and positioning research", "identify queries where a brand is absent or underrepresented"],
          ["Market tracking", "repeat analyses across sessions and providers to observe shifts in AI recommendations"]
        ] },

        { type: "text", heading: "Conclusion", level: 2, paragraphs: [
          "DigiPulse turns AI search visibility into a measurable analytics workflow. It combines brand profile management, query research, multi-provider analysis, mention scoring, competitor comparisons, and historical reporting in one platform."
        ], lead: "The project demonstrates experience in:", list: [
          ["Full-stack product development", "React, TypeScript, Node.js, PostgreSQL, and Prisma"],
          ["AI integrations", "provider abstractions, response normalization, retries, and fallback handling"],
          ["Real-time systems", "WebSocket-based progress reporting for long-running analysis workflows"],
          ["Analytics and data modeling", "metrics, historical comparisons, and structured mention data"],
          ["Product design", "guided setup, query workflows, dashboards, and administrative tools"],
          ["Security and reliability", "authentication, authorization, rate limiting, validation, and monitoring"]
        ] },
        { type: "text", paragraphs: [
          "DigiPulse provides businesses and marketing teams with a practical way to understand how AI assistants represent their brands and how that presence changes over time."
        ] }
      ],
      stack: ["React", "TypeScript", "Node.js", "PostgreSQL", "Prisma", "Tailwind CSS", "WebSockets"],
      accent: "violet",
      links: { live: "#", code: "#" }
    },
{
      id: 2,
      title: "AAI Scanner | Ecommerce Data Extraction Tool",
      tags: ["Desktop App", "Softwares", "Automation", "E-commerce", "Data Extraction", "Data Management"],
      theme: "apps-extensions",
      mark: "▦",
      thumbnail: "assets/images/Projects/IIAI Scanner/thumbnail.webp",
      thumbnailCompact: "assets/images/Projects/IIAI Scanner/thumbnail-compact.webp",
      thumbnailAlt: "AAI Scanner processing product URLs",
      role: "Full-Stack Developer",
      summary: "An Electron desktop app that extracts product data from Shopee, Lazada, TikTok Shop and custom platforms. It supports bulk URL processing, live progress tracking, configurable selectors, multi threaded scraping and Excel export. Built to replace slow manual collection, the tool lets teams pull large product datasets quickly and consistently across multiple marketplaces without writing code or maintaining separate scrapers for each platform.",
      challenge: "Collecting product prices and availability by hand across several marketplaces is slow, error-prone and hard to scale.",
      impact: "Replaces manual copying with a bulk import, scan and export workflow, running up to 20 scrapers at once.",
      content: [
        { type: "text", heading: "Project overview", level: 2, paragraphs: [
          "AAI (Active Asia Inc.) Scanner is a desktop application built with Electron that collects product data from e-commerce platforms. It pairs web automation with a simple interface, so businesses and researchers can pull prices, availability and product details in bulk instead of copying them by hand."
        ] },
        { type: "text", heading: "The problem it solves", paragraphs: [
          "Teams that monitor prices, stock and competitors across several marketplaces end up collecting data manually. That work is slow, easy to get wrong, and does not scale. AAI Scanner automates it: import a list of product URLs, run the scan, and export the results."
        ] },
        { type: "text", heading: "Key features", list: [
          ["Multi-threaded scraping engine", "runs multiple browser instances at once for speed"],
          ["Platform support", "works with Shopee, Lazada and TikTok Shop, and adapts to other sites through configurable selectors"],
          ["Error handling", "retries failed URLs and keeps going when some fail"],
          ["Live progress", "shows scan progress and status as it runs"],
          ["Automatic updates", "delivered through GitHub releases"]
        ] },
        { type: "youtube", id: "DKusN8-5Xdw", caption: "From URL input to data export: multi-threaded scraping, live progress and error handling" },

        { type: "text", heading: "Core features", level: 2 },
        { type: "text", heading: "1. Multi-platform support" },
        { type: "image", src: "assets/images/Projects/IIAI Scanner/Multi-Platform Support.webp", alt: "Platform selection dropdown", caption: "Platform selection dropdown showing Shopee, Lazada and TikTok" },
        { type: "text", lead: "Pre-configured platforms:", list: [
          ["Shopee", "Southeast Asia's leading marketplace"],
          ["Lazada", "full product catalog support"],
          ["TikTok Shop", "social commerce platform"],
          ["Custom platforms", "add any e-commerce site with CSS selector configuration"]
        ] },

        { type: "text", heading: "2. Data input methods" },
        { type: "image", src: "assets/images/Projects/IIAI Scanner/Intelligent Data Input Methods.webp", alt: "Drag-and-drop interface with URL textarea", caption: "Drag-and-drop interface with URL textarea" },
        { type: "text", lead: "Input options:", list: [
          ["Direct URL input", "paste multiple URLs into the app"],
          ["CSV import", "process large URL lists from CSV files"],
          ["Excel integration", "reads .xlsx files and detects URLs automatically"],
          ["Drag and drop", "drop files straight into the interface"],
          ["Clipboard", "paste from the clipboard in one click"]
        ] },

        { type: "text", heading: "3. Scraping engine" },
        { type: "image", src: "assets/images/Projects/IIAI Scanner/scraping-engine.webp", alt: "Progress indicators for multiple scrapers", caption: "Progress indicators showing multiple scrapers in action" },
        { type: "text", lead: "Technical highlights:", list: [
          ["Concurrent processing", "configurable number of parallel scrapers (1 to 20)"],
          ["Page load timeout", "adjustable from 1 to 10 seconds"],
          ["Selector timeout", "tune how long the app waits for elements"],
          ["Automatic retry", "failed URLs are queued for re-scanning"]
        ] },
        { type: "code", label: "Multi-threaded approach", code: [
          "const scrapers = await createScrapers(selectorTimeOut);",
          "scrapers.forEach((scraper, index) => {",
          "  scraper.customId = `scraperView${index}`;",
          "  mainWindow.setBrowserView(scraper);",
          "});"
        ].join("\n") },

        { type: "text", heading: "4. Real-time progress tracking" },
        { type: "image", src: "assets/images/Projects/IIAI Scanner/progress.webp", alt: "Circular progress bar and status information", caption: "Circular progress bar and status information" },
        { type: "text", list: [
          ["Progress indicator", "circular bar with percentage complete"],
          ["Live statistics", "success and failure counts update as the scan runs"],
          ["Elapsed time", "tracks how long the scan has been running"],
          ["Per-URL status", "shows the state of each URL"],
          ["System tray", "progress updates appear in the taskbar"]
        ] },

        { type: "text", heading: "5. Data management and export" },
        { type: "image", src: "assets/images/Projects/IIAI Scanner/data-table.webp", alt: "Table view of scraped data with tabs", caption: "Table view showing scraped data with tabs" },
        { type: "text", lead: "Results are organized into four tabs:", list: [
          ["Main", "all processed URLs"],
          ["Success", "products scraped successfully"],
          ["Failed", "URLs that hit errors, with retry options"],
          ["Invalid", "malformed or incompatible URLs"]
        ] },
        { type: "text", lead: "Export options:", list: [
          ["Excel", "one-click export to .xlsx"],
          ["Clipboard", "copy results to paste into other apps"]
        ] },

        { type: "text", heading: "Automatic update system", level: 2 },
        { type: "image", src: "assets/images/Projects/IIAI Scanner/update.webp", alt: "Update notification interface", caption: "Update notification interface" },
        { type: "text", paragraphs: ["Updates are delivered through GitHub Releases."], lead: "How it works:", list: [
          ["Version check", "the app looks for new releases on startup"],
          ["Background download", "updates download without interrupting work"],
          ["One-click install", "a notification appears when an update is ready"],
          ["Changelog", "see what's new before updating"]
        ] },
        { type: "code", label: "Update handling", code: [
          "autoUpdater.on('update-available', () => {",
          "  const message = {update: 'Update Available', message: 'update'};",
          "  mainWindow.webContents.send('data-from-main', message);",
          "});",
          "",
          "autoUpdater.on('update-downloaded', () => {",
          "  const message = {update: 'Updating App...', message: 'update'};",
          "  mainWindow.webContents.send('data-from-main', message);",
          "});"
        ].join("\n") },

        { type: "text", heading: "Technical architecture", level: 2 },
        { type: "text", lead: "Frontend", list: [
          ["HTML5/CSS3", "responsive interface"],
          ["Vanilla JavaScript", "lightweight client-side logic"],
          ["Custom UI components", "hand-built progress indicators and animations"]
        ] },
        { type: "text", lead: "Backend", list: [
          ["Electron.js", "cross-platform desktop framework"],
          ["Node.js", "file operations and process management"],
          ["ExcelJS", "spreadsheet reading and export"],
          ["Electron Store", "persistent configuration"],
          ["Electron Updater", "GitHub-based automatic updates"]
        ] },
        { type: "text", heading: "Key architectural decisions" },
        { type: "text", lead: "1. Multi-process architecture" },
        { type: "code", code: [
          "// Main process handles browser views",
          "createBrowserView() {",
          "  browserView = new BrowserView();",
          "  browserView.webContents.setMaxListeners(50);",
          "  browserView.webContents.setZoomFactor(1);",
          "}"
        ].join("\n") },
        { type: "text", lead: "2. IPC communication", list: [
          "Separates the interface from the scraping logic",
          "Event-driven design keeps the UI responsive"
        ] },
        { type: "text", lead: "3. Dynamic configuration", list: [
          "JSON-based platform configurations",
          "Hot-reloadable selectors",
          "Settings saved per user"
        ] },
        { type: "text", lead: "4. GitHub integration", list: [
          "Automated builds with GitHub Actions",
          "Release management and version tagging"
        ] },

        { type: "text", heading: "User interface design", level: 2, paragraphs: [
          "The interface is built for function first, without losing visual polish."
        ], list: [
          ["Dark theme", "easier on the eyes during long sessions"],
          ["Logical grouping", "related controls sit together"],
          ["Progressive disclosure", "advanced options stay hidden until needed"],
          ["Immediate feedback", "every action gives visible confirmation"]
        ] },
        { type: "youtube", id: "DvLH-XRQJ9k", caption: "Up to 20 scanners running simultaneously" },
        { type: "text", heading: "Key UI components" },
        { type: "text", lead: "Control panel", list: [
          "Platform selection with visual indicators",
          "Quick access to configuration",
          "Start/stop toggle",
          "Update status indicator"
        ] },
        { type: "text", lead: "Built-in browser", list: [
          "Verify URLs inside the app",
          "Back, forward and refresh controls",
          "URL bar with protocol detection"
        ] },
        { type: "text", lead: "Settings panel", list: [
          "Sliders for timeout configuration",
          "CSS selector customization",
          "Platform management",
          "Auto-update preferences"
        ] },

        { type: "text", heading: "Advanced features", level: 2 },
        { type: "text", heading: "Custom platform integration", paragraphs: [
          "Users can add support for any e-commerce site:"
        ], list: [
          "Define the platform name and homepage URL",
          "Configure CSS selectors for each data point",
          "Test and refine selector accuracy",
          "Save the configuration for future use"
        ] },
        { type: "image", src: "assets/images/Projects/IIAI Scanner/Custom Platform Integration.webp", alt: "Adding a new platform step by step", caption: "Adding a new platform step-by-step"},
        { type: "text", heading: "Error recovery" },
        { type: "image", src: "assets/images/Projects/IIAI Scanner/failed-urls.webp", alt: "Failed URLs with retry options", caption: "Failed URLs with retry options" },
        { type: "text", lead: "Failure scenarios are sorted so nothing is lost:", list: [
          ["Network timeouts", "failed URLs are queued for another attempt"],
          ["Missing elements", "reported with details"],
          ["Product unavailable", "categorized separately"],
          ["Invalid URLs", "identified and separated immediately"]
        ] },
        { type: "text", heading: "Performance", list: [
          ["Lazy loading", "browser views are created on demand"],
          ["Memory management", "completed scrapers are cleaned up"],
          ["Data structures", "built for large URL lists"]
        ] },

        { type: "text", heading: "Use cases", level: 2, list: [
          ["Competitive price monitoring", "track competitor pricing across platforms"],
          ["Inventory management", "monitor stock for dropshipping or retail arbitrage"],
          ["Market research", "collect product data for trend analysis"],
          ["Price comparison", "build datasets for comparison sites or apps"]
        ] },
        { type: "text", heading: "Privacy and reliability", level: 2, lead: "Data privacy", list: [
          ["Local processing", "extraction runs on the user's own machine"],
          ["No cloud backend", "your data and settings stay with you"],
          ["Local settings", "configuration files are stored in the user's documents folder"]
        ] },
        { type: "text", lead: "Error handling", list: [
          ["Graceful degradation", "partial failures don't stop the whole scan"],
          ["Detailed logging", "clear error messages for debugging"],
          ["Notifications", "desktop alerts when a scan finishes"]
        ] },
        { type: "text", heading: "Planned features", level: 2, list: [
          ["API integration", "REST API for programmatic access"],
          ["Scheduling", "automated periodic scraping"],
          ["Analytics", "built-in visualization and trends"],
          ["Cloud sync", "optional configuration backup"],
          ["Proxy support", "better rate-limit management"],
          ["Multi-language support", "interface translations"]
        ] },
        { type: "text", heading: "What this project shows", level: 2, paragraphs: [
          "AAI Scanner is a complete desktop product, from the scraping engine and interface to automated builds and updates through GitHub Actions."
        ], list: [
          ["Full-stack development", "Electron, Node.js and modern web technologies"],
          ["UI/UX design", "a clear interface for a technical task"],
          ["Software architecture", "separated processes and configurable platforms"],
          ["DevOps", "CI/CD with GitHub Actions"],
          ["Performance", "efficient handling of concurrent operations"]
        ] },
        { type: "image", src: "assets/images/Projects/IIAI Scanner/closing.webp", alt: "AAI Scanner", caption: "" },
        { type: "text", note: true, paragraphs: [
          "This project demonstrates advanced proficiency in desktop application development, web automation, user interface design, and modern DevOps practices. The codebase reflects best practices in software engineering including modular architecture, error handling, performance optimization, and continuous delivery through GitHub integration."
        ] }
      ],
      stack: ["Electron", "Node.js", "JavaScript", "HTML/CSS", "ExcelJS", "GitHub Actions"],
      accent: "violet",
      links: { live: "#", code: "#" }
    },
{
      id: 3,
      title: "eBay Automotive Parts Market Intelligence Tool",
      tags: ["Chrome Extension", "Softwares", "Automation", "Market Research", "AI Systems", "E-commerce", "Data Management", "Data Extraction"],
      theme: "apps-extensions",
      mark: "⬡",
      thumbnail: "assets/images/Projects/eBay Assistant/thumbnail.webp",
      thumbnailCompact: "assets/images/Projects/eBay Assistant/thumbnail-compact.webp",
      thumbnailAlt: "eBay Assistant side panel next to an eBay auto parts search",
      role: "Full-Stack Chrome Extension Developer & Automation Engineer",
      summary: "A Chrome extension built for a client to automate eBay research for automotive parts. It replaced over 4 hours of daily manual data collection by tracking sales, monitoring listings, analyzing pricing trends and classifying products with AI. Features include real time scraping, dual LLM integration with local and Groq API models, batch processing and market analytics. Delivered 98% time savings and raised data accuracy from 85% to over 99%, enabling data driven inventory and pricing decisions.",
      challenge: "Manually tracking thousands of car parts listings every day to count sales, monitor active listings, follow price changes and spot market trends.",
      impact: "Replaced hours of daily manual research with an automated, AI-assisted workflow that exports actionable market data.",
      content: [
        { type: "text", heading: "eBay Assistant - Chrome Extension", level: 2, lead: "An intelligent market research automation tool that transforms manual eBay car parts analysis into automated insights, tracking sales trends, listing movements, and market statistics." },
        { type: "image", src: "assets/images/Projects/eBay Assistant/eBay Assistant - Chrome Extension.webp", alt: "eBay search results for auto parts with the eBay Assistant side panel open on the right, showing item, brand, model and year fields", caption: "eBay Assistant side panel running alongside an eBay auto parts search" },

        { type: "text", heading: "Overview", level: 2, paragraphs: [
          "eBay Assistant is a sophisticated Chrome extension developed for a client to automate the tedious process of manually tracking car parts listings on eBay. What traditionally required hours of manual data collection and analysis is now accomplished in minutes with AI-powered classification and comprehensive market insights."
        ] },

        { type: "text", heading: "Business problem solved", level: 2, lead: "Client challenge: manually tracking thousands of car parts listings daily to:", list: [
          "Count total sales within specific timeframes",
          "Monitor active listings",
          "Track price fluctuations",
          "Analyze seller patterns",
          "Identify market trends"
        ] },
        { type: "text", lead: "My solution: a fully automated Chrome extension that:", list: [
          "Scrapes eBay listings in real-time",
          "Classifies products using AI",
          "Generates comprehensive market statistics",
          "Exports actionable business intelligence"
        ] },

        { type: "text", heading: "Key features", level: 2, lead: "Market research automation", list: [
          ["Sales tracking", "automatically counts sold items vs. active listings"],
          ["Time-based analysis", "filter and analyze listings by specific date ranges"],
          ["Price intelligence", "track pricing trends and averages across sellers"],
          ["Seller analytics", "identify top sellers and their market share"],
          ["Inventory monitoring", "real-time tracking of part availability"]
        ] },

        { type: "text", heading: "Technical capabilities", level: 2, list: [
          ["AI-powered classification", "dual LLM integration for intelligent part categorization"],
          ["Batch processing", "handle thousands of listings efficiently"],
          ["Smart filtering", "advanced filtering by brand, model, year, position, and variants"],
          ["Data export", "CSV generation for further analysis in Excel/Sheets"],
          ["Visual indicators", "real-time highlighting of matched items during collection"]
        ] },

        { type: "text", heading: "Data collection process", level: 2 },
        { type: "image", src: "assets/images/Projects/eBay Assistant/Data Collection Process.webp", alt: "eBay results for a 2012 Hyundai Accent side mirror with matched listings outlined in red, next to the eBay Assistant panel showing item, brand, model and year filters", caption: "Automated scanning with visual feedback showing matched listings" },

        { type: "text", heading: "AI classification results", level: 2 },
        { type: "image", src: "assets/images/Projects/eBay Assistant/AI Classification Results.webp", alt: "Chrome DevTools console showing the LLM response and a processed product list over the eBay Assistant panel", caption: "Console output showing the LLM response and the processed product list" },
        { type: "image", src: "assets/images/Projects/eBay Assistant/AI Classification Results-2.webp", alt: "Chrome DevTools console showing JSON classification results with item ID, item name, position, side, set status and confidence score for each listing", caption: "Batch classification results showing position, side, and confidence scores" },

        { type: "text", heading: "Workflow", level: 2 },
        { type: "youtube", id: "eyuohalBx5U", caption: "Workflow walkthrough: scanning eBay listings from the side panel and highlighting matches" },

        { type: "text", heading: "Technical implementation", level: 2 },
        { type: "code", label: "Key metrics tracked", code: [
          '// Sample data structure for market insights',
          '{',
          '  "market_analysis": {',
          '    "total_listings": 1247,',
          '    "sold_items": 423,',
          '    "active_listings": 824,',
          '    "average_price": "$127.50",',
          '    "price_range": {',
          '      "min": "$45.00",',
          '      "max": "$350.00"',
          '    },',
          '    "top_sellers": [',
          '      {"name": "autoparts_pro", "items": 87, "market_share": "20.6%"},',
          '      {"name": "car_parts_usa", "items": 62, "market_share": "14.7%"}',
          '    ],',
          '    "daily_trends": {',
          '      "new_listings": 47,',
          '      "items_sold": 23,',
          '      "price_change": "+2.3%"',
          '    }',
          '  }',
          '}'
        ].join("\n") },
        { type: "code", label: "Intelligent market scanning", code: [
          "// Automated scrolling with content detection",
          "function autoScroll() {",
          "    let previousHeight = 0;",
          "    let scrollAttempts = 0;",
          "",
          "    const scrollInterval = setInterval(() => {",
          "        window.scrollBy(0, 1500); // Optimized scroll speed",
          "        let currentHeight = document.body.scrollHeight;",
          "",
          "        if (currentHeight === previousHeight) {",
          "            scrollAttempts++;",
          "        } else {",
          "            scrollAttempts = 0; // Reset on new content",
          "        }",
          "",
          "        if (scrollAttempts > 3) {",
          "            clearInterval(scrollInterval);",
          "            sendCollectedData(); // Process complete dataset",
          "        }",
          "        previousHeight = currentHeight;",
          "    }, 500);",
          "}"
        ].join("\n") },
        { type: "code", label: "Market intelligence processing", code: [
          "// Extract market-relevant data",
          "const itemData = {",
          "    itemName: itemNameHolder.textContent.trim(),",
          "    sellerInfo: sellerHolder.textContent.split(' ')[0],",
          "    itemPrice: priceHolder.textContent.replace(/[^0-9.]/g, ''),",
          '    itemId: matchId ? matchId[1] : "N/A",',
          "    listingDate: extractListingDate(), // Custom function",
          '    soldStatus: currentUrl.includes("LH_Sold"),',
          "    condition: extractCondition() // New, Used, Refurbished",
          "};"
        ].join("\n") },
        { type: "code", label: "AI-powered classification system", code: [
          "const classificationRules = {",
          '    "position_mapping": {',
          '        "front_side": ["front driver lh", "front passenger rh"],',
          '        "rear_side": ["rear driver lh", "rear passenger rh"]',
          "    },",
          '    "set_detection": ["driver and passenger", "left/right", "set of"],',
          '    "quality_indicators": ["oem", "aftermarket", "genuine"]',
          "};"
        ].join("\n") },
        { type: "code", label: "Architecture overview", code: [
          "┌─────────────────────────────────────────┐",
          "│            eBay Marketplace             │",
          "├─────────────────────────────────────────┤",
          "│      Chrome Extension Architecture      │",
          "├─────────────────────────────────────────┤",
          "│                                         │",
          "│  ┌──────────────┐     ┌──────────────┐  │",
          "│  │   Content    │     │     Side     │  │",
          "│  │    Script    │◄────│    Panel     │  │",
          "│  │  (Scraping)  │     │  (Control)   │  │",
          "│  └──────┬───────┘     └──────┬───────┘  │",
          "│         └─────────┬──────────┘          │",
          "│                   ▼                     │",
          "│         ┌───────────────────┐           │",
          "│         │    Background     │           │",
          "│         │      Service      │           │",
          "│         └─────────┬─────────┘           │",
          "│                   ▼                     │",
          "│         ┌───────────────────┐           │",
          "│         │     AI Layer      │           │",
          "│         │ ┌───────┬───────┐ │           │",
          "│         │ │ Local │ Groq  │ │           │",
          "│         │ │  LLM  │  API  │ │           │",
          "│         │ └───────┴───────┘ │           │",
          "│         └───────────────────┘           │",
          "│                                         │",
          "└─────────────────────────────────────────┘"
        ].join("\n") },

        { type: "text", heading: "Use cases and applications", level: 2 },
        { type: "text", heading: "Primary use case: automotive parts market research", list: [
          ["Inventory planning", "identify which parts are selling fastest"],
          ["Pricing strategy", "analyze competitor pricing and market rates"],
          ["Demand forecasting", "track seasonal trends and popular models"],
          ["Supplier analysis", "identify reliable sellers with consistent inventory"]
        ] },
        { type: "text", heading: "Secondary applications", list: [
          ["Competitive intelligence", "monitor competitor listings and strategies"],
          ["Market entry analysis", "assess market saturation for specific parts"],
          ["Quality control", "track customer feedback on different suppliers"],
          ["Investment decisions", "data-driven insights for inventory purchases"]
        ] },

        { type: "text", heading: "Innovation highlights", level: 2 },
        { type: "text", heading: "Problem-solving approach", list: [
          ["Identified pain point", "spending 8-12+ hours daily on manual research"],
          ["Analyzed workflow", "mapped the entire manual process"],
          ["Designed solution", "created an automated system with AI enhancement"],
          ["Delivered results", "98% time reduction with improved accuracy"]
        ] },
        { type: "text", heading: "Technical innovations", list: [
          ["Dynamic content handling", "MutationObserver for real-time page changes"],
          ["Duplicate prevention", "intelligent deduplication using composite keys"],
          ["Scalable architecture", "batch processing for handling 1000+ items"],
          ["Flexible classification", "configurable AI agents for different analysis types"]
        ] },

        { type: "text", heading: "Performance metrics", level: 2 },
        { type: "code", code: [
          '// Extension Performance Stats',
          '{',
          '  "processing_speed": {',
          '    "items_per_minute": 450,',
          '    "classification_time": "0.2s per item",',
          '    "export_time": "< 1 second for 1000 items"',
          '  },',
          '  "accuracy": {',
          '    "item_matching": "99.2%",',
          '    "classification_confidence": "0.87 average",',
          '    "duplicate_detection": "100%"',
          '  },',
          '  "resource_usage": {',
          '    "memory_footprint": "< 50MB",',
          '    "cpu_usage": "< 5% during scan",',
          '    "api_efficiency": "100 items per request"',
          '  }',
          '}'
        ].join("\n") },

        { type: "text", heading: "Future enhancements", level: 2, list: [
          "Real-time price alerts",
          "Predictive analytics for market trends",
          "Multi-marketplace support (Amazon, Facebook)",
          "API endpoint for integration with client's systems",
          "Machine learning model for demand forecasting",
          "Automated report generation and email delivery"
        ] },

        { type: "text", heading: "Security and compliance", level: 2, list: [
          "No sensitive data stored locally",
          "OAuth2 for secure Google Sheets integration",
          "Respects eBay's robots.txt and rate limits",
          "GDPR compliant data handling"
        ] },
        { type: "text", lead: "Transforming manual market research into automated intelligence" },
        { type: "text", note: true, paragraphs: [
          "This project demonstrates expertise in solving real business problems through innovative automation, AI integration, and user-centric design. Built to deliver measurable ROI and operational efficiency."
        ] },
        { type: "text", paragraphs: [
          "Technologies: Chrome Extensions API, JavaScript ES6+, AI/ML integration, web scraping, data analytics, OAuth2, responsive design"
        ] },

        { type: "text", heading: "Installation and configuration", level: 2, lead: "Quick start guide", paragraphs: [
          "1. Load the extension in Chrome developer mode"
        ] },
        { type: "image", src: "assets/images/Projects/eBay Assistant/Installation & Configuration.webp", alt: "Step-by-step Chrome instructions for loading the extension: open the three-dot menu, go to More tools and Extensions, turn on Developer mode, choose Load unpacked, then select the extension folder", caption: "Loading the extension in Chrome developer mode" },
        { type: "text", paragraphs: [
          "2. Navigate to the eBay automotive parts section",
          "3. Configure search parameters:"
        ] },
        { type: "code", code: [
          "Item: Tail Light",
          "Brand: Toyota",
          "Model: Camry",
          "Year Range: 2018-2023"
        ].join("\n") },
        { type: "text", paragraphs: [
          "4. Enable classification agents as needed",
          "5. Click Execute to start the automated analysis"
        ] },
        { type: "text", lead: "Advanced configuration", list: [
          "Custom selector patterns for different eBay layouts",
          "API endpoint configuration for different LLM providers",
          "Export format customization",
          "Scheduling for automated daily reports"
        ] }
      ],
      stack: ["Chrome Extension", "JavaScript (ES6+)", "Groq API", "Local LLM", "Web Scraping", "OAuth2"],
      accent: "violet",
      links: { live: "#", code: "#" }
    },
{
      id: 4,
      title: "OneVision | Outreach Tracking Chrome Extension",
      tags: ["Chrome Extension", "Softwares", "Automation", "Lead Generation", "Data Management", "Recruitment"],
      theme: "apps-extensions",
      mark: "O",
      thumbnail: "assets/images/Projects/OneVision Tool/thumbnail.webp",
      thumbnailCompact: "assets/images/Projects/OneVision Tool/thumbnail-compact.webp",
      thumbnailAlt: "OneVision Tool control panel on an Instagram page showing a list of accounts with their contact status",
      role: "Chrome Extension Developer",
      summary: "A Chrome extension built for a recruitment agency in the Netherlands to support lead generation and talent scouting on Instagram and X. It keeps one record of which accounts have already been contacted so nobody is approached twice, and adds quick message shortcuts plus an optional shared archive in Google Sheets. The tool removed the risk of duplicate outreach and gave the team a simple shared view of every conversation across both platforms.",
      challenge: "Several scouts search Instagram and X at the same time, so two people could easily message the same account, and it was hard to tell at a glance whether a profile had already been contacted.",
      impact: "Scouts see the status of an account while they browse, accounts that were already processed can be hidden, and the team can share one archive. That prevents double outreach and speeds up daily lead generation and scouting.",
      content: [
        { type: "text", heading: "Project overview", level: 2, paragraphs: [
          "OneVision Tool is a browser extension built for a recruitment agency based in the Netherlands. Scouts use it for lead generation and talent scouting on Instagram and X, to find and contact prospects faster and to keep track of who has already been contacted. It adds a control panel directly on the page and a popup for settings.",
          "It runs in Chrome and Edge and needs no server of its own. Lists and statuses are kept in the browser, and the archive can be shared with the whole team through Google Sheets."
        ] },
        { type: "image", src: "assets/images/Projects/OneVision Tool/onevision-tool-control-panel.webp", alt: "OneVision Tool control panel on an Instagram profile page, showing a table of listed accounts with their status, progress counts and navigation controls", caption: "The OneVision Tool control panel on the page, with the working list and progress counts" },

        { type: "text", heading: "The problem it solves", level: 2, paragraphs: [
          "Scouting for talent on social media is a high volume job. Several scouts search the same platforms at the same time, often in the same corners of Instagram and X, so it is easy for two people to message the same account.",
          "Without a shared record, the only way to check whether someone was already contacted is to dig through messages or spreadsheets by hand. That is slow, and a missed check means the same person gets approached twice by the same agency."
        ] },

        { type: "text", heading: "Why it matters", level: 2, list: [
          ["No double outreach", "every account has a clear status, so a scout knows straight away whether to message it, skip it or leave it"],
          ["A professional image", "talent is not contacted twice by the same agency, which protects the agency's reputation"],
          ["Time saved", "scouts no longer search through message history or spreadsheets to check an account, and quick messages cut the typing"],
          ["One shared record", "with Google Sheets sync, the whole team works from the same archive of processed accounts"],
          ["Consistent messages", "saved shortcuts keep the wording of first messages the same across the team"],
          ["Clear progress", "totals show how much of a list has been processed, contacted or discarded"]
        ] },

        { type: "text", heading: "Built for lead generation", level: 2, paragraphs: [
          "Beyond tracking, OneVision Tool supports the whole lead generation routine of a sourcing team. Scouts find prospects on social media, qualify them, make the first contact and keep a record of the result, all from one panel."
        ], list: [
          ["Prospecting", "build a list of potential talent as profiles are found on Instagram and X"],
          ["Qualifying", "discard profiles that are not a fit, so the list only holds real prospects"],
          ["First contact", "send the first message with saved shortcuts, so every lead gets a consistent introduction"],
          ["Outreach tracking", "mark each lead as contacted and see processed and unprocessed totals at a glance"],
          ["No duplicate leads", "the archive and Google Sheets sync make sure a lead is only worked once across the whole team"],
          ["A record of every lead", "the archive keeps a list of every account that was processed, ready to copy or review"]
        ] },

        { type: "text", heading: "See it in action", level: 2, paragraphs: [
          "A walkthrough of OneVision Tool at work: activating it, building a list, marking accounts as contacted or discarded, using quick messages and checking the archive."
        ] },
        { type: "youtube", id: "EJbsW0tGBec", caption: "Demo: how scouts use OneVision Tool on Instagram and X, from activation to the shared archive" },

        { type: "text", heading: "Key features", level: 2, list: [
          ["Add to list button", "every detected profile gets a button that reads Add to List, Remove or Archived, depending on where the account stands"],
          ["Separate lists for X and Instagram", "each platform keeps its own working list"],
          ["Contacted and Discarded", "mark an account as contacted after messaging it, or discard it when it should not be contacted"],
          ["Working table", "shows each account link, the account used and its status, with totals for processed, unprocessed, contacted and discarded"],
          ["Previous and next navigation", "move through the list one account at a time"],
          ["Quick messages", "type a shortcut of two to five characters and it expands into a saved message, with an optional auto send for the primary message"],
          ["Archive", "processed accounts are saved by username without duplicates, and can be viewed, edited, copied or cleared"],
          ["Hide archived users", "accounts that were already processed are labeled or hidden, so search results show fresh profiles"],
          ["Google Sheets sync", "the archive can be mirrored to a shared spreadsheet, with one tab for X and one for Instagram"]
        ] },
        { type: "image", src: "assets/images/Projects/OneVision Tool/onevision-tool-add-to-list-x.webp", alt: "X profile page showing the OneVision Tool button in its three states: Add to List, Remove and Archived", caption: "The OneVision Tool button on X profiles shows whether an account is new, already on your list or archived." },
        { type: "image", src: "assets/images/Projects/OneVision Tool/onevision-tool-add-to-list-ig.webp", alt: "Instagram profile page showing the OneVision Tool button in its three states: Add to List, Remove and Archived", caption: "The OneVision Tool button on Instagram profiles shows whether an account is new, already on your list."},

        { type: "text", heading: "How scouts use it", level: 2, list: [
          ["Activate", "open X or Instagram, click the OneVision Tool icon and press Activate"],
          ["Browse as usual", "search for talent the normal way and the OneVision Tool button appears on each profile"],
          ["Build the list", "click Add to List on accounts worth contacting"],
          ["Work the list", "open each account with the next button, send the message, then mark it Contacted or Discard it"],
          ["Archive", "save the processed accounts to the archive, and to Google Sheets if sync is on"],
          ["Search again", "archived accounts show as Archived or stay hidden, so the next search starts with new people"]
        ] },
        { type: "image", src: "assets/images/Projects/OneVision Tool/onevision-tool-list-and-status.webp", alt: "OneVision Tool table listing account links with the account used and a status of Contacted or Discarded, with totals for processed, unprocessed, contacted and discarded accounts", caption: "Working the list: a status for every account and live totals" },

        { type: "text", heading: "Quick messages", level: 2, paragraphs: [
          "Scouts send many similar first messages, so OneVision Tool lets each team save its own. In the popup, every quick message has a short shortcut and the message text. When a scout types the shortcut in a chat box, OneVision Tool swaps it for the full message.",
          "One quick message can be set as the primary message. It can be sent automatically when moving through the list, if auto send is switched on."
        ] },
        { type: "image", src: "assets/images/Projects/OneVision Tool/onevision-tool-quick-messages.webp", alt: "OneVision Tool popup quick message settings with a primary message, an auto send option and extra shortcuts of two to five characters", caption: "Quick messages: a short shortcut expands into a saved message" },

        { type: "text", heading: "Archive and shared tracking", level: 2, paragraphs: [
          "The archive is the memory of the tool. Every processed account is saved by username, duplicates are removed, and each platform has its own archive. With hide archived users switched on, scouts only see accounts nobody has handled yet."
        ] },
        { type: "image", src: "assets/images/Projects/OneVision Tool/onevision-tool-hide-archived.webp", alt: "Instagram or X search results where accounts that were already processed are marked Archived or hidden by OneVision Tool", caption: "Accounts already processed are labeled or hidden, so scouts only see fresh profiles" },
        { type: "image", src: "assets/images/Projects/OneVision Tool/onevision-tool-archive-popup.webp", alt: "OneVision Tool popup archive view listing archived account links with options to edit, copy and clear the list", caption: "The archive: view, edit, copy or clear the accounts already processed" },
        { type: "text", paragraphs: [
          "When Google Sheets sync is on, new archive entries are added to a shared spreadsheet with one tab for X and one for Instagram. Everyone using the sheet shares the same record, which is what stops two scouts from contacting the same account."
        ] },
        { type: "image", src: "assets/images/Projects/OneVision Tool/onevision-tool-google-sheets-sync.webp", alt: "Google Sheet with Twitter Archive and Instagram Archive tabs listing account links, next to the OneVision Tool Google Sheets setting", caption: "Optional Google Sheets sync: one archive shared by the whole team" },

        { type: "text", heading: "Use cases", level: 2, list: [
          ["Lead generation at scale", "scouts can build, qualify and contact large lists of prospects while the tool keeps track of every lead"],
          ["Scouting without overlap", "several scouts can search the same platforms without contacting the same people"],
          ["Shift handover", "the archive shows what was already done, so a scout can pick up where a colleague stopped"],
          ["Cleaner searches", "hiding archived accounts leaves only new profiles to review"],
          ["Skipping unsuitable profiles", "discarded accounts are recorded, so nobody reviews them again"],
          ["Light reporting", "contacted and discarded totals and the archive count show how much outreach was done"],
          ["Training new scouts", "one panel and one process make it easy for new team members to work the same way as everyone else"],
          ["Standard first messages", "shortcuts make sure the agency's introduction is sent in the same words every time"]
        ] },

        { type: "text", heading: "Technical implementation", level: 2, list: [
          ["Manifest V3 extension", "runs in Chrome and Edge with no build step"],
          ["Content script", "injects the control panel into X and Instagram and uses a MutationObserver, so the buttons stay in place as the page changes"],
          ["Selectors file", "platform specific selectors live in one JSON file, so they can be updated quickly when X or Instagram change their layout"],
          ["Popup", "handles activation, the archive, quick messages and the Google Sheets setting"],
          ["Service worker", "detects the active platform and handles communication with Google Sheets"],
          ["Browser storage", "lists, statuses and settings are saved with chrome.storage.local"],
          ["Google sign in and Sheets API", "reads and writes the shared archive, and checks an access flag kept in the spreadsheet"]
        ] },
        { type: "code", label: "How the pieces connect", code: [
          "[Popup: settings, archive, quick messages] ──┐",
          "                                             ├──► [Browser storage] ──► [Service worker] ──► [Google Sheets archive]",
          "[X and Instagram pages: control panel] ──────┘"
        ].join("\n") },

        { type: "text", heading: "How to install it", level: 2, lead: "OneVision Tool is installed from its folder, so no store account is needed.", paragraphs: [
          "1. Save the OneVision Tool folder in a permanent place on your computer. The folder must contain the manifest.json file, and the browser reads it from there each time it starts.",
          "2. Open the extensions page. Type chrome://extensions in Chrome, or edge://extensions in Edge."
        ] },
        { type: "text", paragraphs: [
          "3. Turn on Developer mode, using the switch at the top right of the page.",
          "4. Click Load unpacked and select the OneVision Tool folder."
        ] },
        { type: "image", src: "assets/images/Projects/OneVision Tool/onevision-tool-load-unpacked.webp", alt: "Browser extensions page with Developer mode turned on and the Load unpacked button highlighted", caption: "Installing OneVision Tool: turn on Developer mode and choose Load unpacked" },
        { type: "text", paragraphs: [
          "5. Open X or Instagram and click the OneVision Tool icon in the toolbar. If you cannot see it, pin it from the puzzle piece menu.",
          "6. Press Activate. The page reloads and the control panel appears."
        ] },
        { type: "image", src: "assets/images/Projects/OneVision Tool/onevision-tool-popup-activate.webp", alt: "OneVision Tool popup with the Activate button and the settings for hiding archived users and Google Sheets sync", caption: "Activating OneVision Tool from the toolbar popup" },
        { type: "text", paragraphs: [
          "7. Optional: turn on Google Sheets sync in the popup and paste the link to your spreadsheet. The sheet needs one tab named Twitter Archive and one named Instagram Archive, with the account links in column A.",
          "After changing any file or updating the extension, reload it on the extensions page and refresh the X or Instagram tab."
        ] },

        { type: "text", heading: "What this project shows", level: 2, list: [
          ["Lead generation", "building the tools and the process behind prospecting, first contact and outreach tracking for a sourcing team"],
          ["Browser extension development", "Manifest V3, content scripts, a service worker and a popup working together"],
          ["Working with pages you do not control", "a MutationObserver and a separate selectors file keep the tool working on constantly changing sites"],
          ["Google APIs", "Google sign in and the Sheets API used to share data across a team"],
          ["Data handling", "username normalization and deduplication, so each account appears only once"],
          ["Solving a real team problem", "turning a daily frustration in a recruitment workflow into a tool the team can use straight away"]
        ] },

        { type: "text", note: true, paragraphs: [
          "Note: This tool is now live in production and in use by the client, and it belongs to them. The screenshots on this page come from a recorded demonstration, with personal and account details removed."
        ] }
      ],
      stack: ["JavaScript", "Chrome Extension (Manifest V3)", "Chrome Storage API", "Google Sheets API", "Google OAuth", "HTML and CSS"],
      accent: "violet",
      links: { live: "#", code: "#" }
    },
{
      id: 5,
      title: "AI Article Generator Rebuilt in Google Apps Script",
      tags: ["Softwares", "Automation", "AI Systems", "AI Content", "Content Generation", "SEO", "Google Apps Script", "API Integration"],
      theme: "content-design",
      mark: "✦",
      thumbnail: "assets/images/Projects/Article Generator/thumbnail.webp",
      thumbnailCompact: "assets/images/Projects/Article Generator/thumbnail-compact.webp",
      thumbnailAlt: "Google Sheet used to create AI-generated articles with the generated content next to the input fields",
      role: "Automation Developer",
      summary: "A full migration of an automatic article creation workflow from Make scenarios to a single Google Apps Script using HTTP requests and API integrations. The script validates inputs, checks the target website, builds one consolidated prompt for the Claude and OpenAI APIs, and writes the finished article to a Google Sheet. This page shows the development stage, while the final version runs in production for the client who owns it, cutting reliance on external automation platforms.",
      challenge: "The content creation workflow ran across several Make scenarios and prompts, spreading the logic over many modules and making it harder to maintain, debug and extend.",
      impact: "The whole process now runs in JavaScript with no Make scenario. It stops early on missing fields or an unreachable site, and delivers the finished article to a sheet for review and prompt adjustments.",
      content: [
        { type: "text", heading: "Project overview", level: 2, paragraphs: [
          "This project recreates an automatic content creation workflow, originally built with Make scenarios, entirely in Google Apps Script. The script takes a site and a title, checks that the input and the target website are valid, sends a single comprehensive prompt to the Claude and OpenAI APIs, and places the generated article in a Google Sheet for review."
        ] },
        { type: "image", src: "assets/images/Projects/Article Generator/article-generator-sheet.webp", alt: "Google Sheet used to create AI-generated articles, with input fields for site and title and the generated article in a linked column", caption: "The Google Sheet used to create articles and review the generated content" },

        { type: "text", heading: "The problem it solves", paragraphs: [
          "A workflow built from many Make modules and separate prompts is quick to start but gets harder to manage as it grows. The logic, prompts and error handling end up spread across a scenario, and each change means editing several places.",
          "Moving everything into one script keeps the logic, prompts and validation in a single codebase that can be versioned, tested and changed in one place."
        ] },

        { type: "text", heading: "Key features", list: [
          ["Fully in JavaScript", "the whole workflow runs in Google Apps Script, with no Make scenario involved"],
          ["Input validation", "missing required fields, such as the site or the title, return a clear error and stop the run"],
          ["Site check before generation", "the script requests the target website first, and does not continue if the link is not working"],
          ["Single consolidated prompt", "the prompts from the original scenarios were combined into one prompt that tells the AI how the automation works and what article to write"],
          ["Organized prompt code", "the prompt is split into separate parts in the code so a very long prompt stays readable and easy to edit"],
          ["Activity log", "a dedicated sheet records what the script is doing so each run can be followed"],
          ["Review in the sheet", "the finished article appears in a linked sheet where it can be checked and the prompt adjusted"]
        ] },

        { type: "text", heading: "How it works", level: 2, list: [
          ["Input", "the user enters the required details, such as the target site and the article title, in the sheet and starts the run"],
          ["Validation", "the script checks every required field and returns an explicit message such as a missing site or a missing title"],
          ["Site check", "an HTTP request confirms the target website responds before any content is generated"],
          ["Prompt assembly", "the separate prompt parts are combined into one prompt for the whole article"],
          ["Generation", "the script calls the Claude and OpenAI APIs over HTTP and processes the responses"],
          ["Output", "the generated article is written to the linked sheet, and the steps taken are recorded in the log"]
        ] },
        { type: "image", src: "assets/images/Projects/Article Generator/validation-error.webp", alt: "Error message in the Google Sheet reporting a missing required field before the article is created", caption: "Validation in action: a missing field stops the run with a clear error" },

        { type: "text", heading: "Development progress", level: 2 },
        { type: "text", heading: "Stage 1: step-by-step generation", paragraphs: [
          "The first recording shows an early build with tests and progress so far. The article is generated in stages, using HTTP requests to fetch each result from the API. It produces the niche, then the outline, then the opening paragraph and headings, with a log sheet to follow what is happening and the remaining sections planned as the next steps."
        ] },
        { type: "youtube", id: "5lFlM7pX340", caption: "Early development: test runs of the staged generation, showing the niche, outline and opening paragraph" },
        { type: "text", heading: "Stage 2: one prompt for the full article", paragraphs: [
          "The second recording shows a functioning version, still running in a testing environment. It consolidates the individual scenario prompts into a single prompt that explains how the automation works, so one request can produce the entire article. The script still runs the validation and site checks first, and the prompt remains split into parts in the code."
        ] },
        { type: "youtube", id: "v9KpD9wCc3A", caption: "Functioning version in testing: validation errors, the site check and full article generation from a single prompt" },

        { type: "text", heading: "Prompt design", level: 2, paragraphs: [
          "Turning several scenario prompts into one meant rewriting them so the AI understands the whole workflow, not just one step. The consolidated prompt describes how the automation works and what the finished article should contain, and the code keeps its parts separate so each one can be tuned without touching the rest."
        ] },

        { type: "text", heading: "Technical implementation", level: 2, list: [
          ["Google Apps Script", "JavaScript running inside Google Sheets, replacing the Make scenario logic"],
          ["HTTP requests", "UrlFetchApp calls to check the target site and to reach the Claude and OpenAI APIs"],
          ["Claude and OpenAI API integration", "requests are built from the consolidated prompt and the responses are processed into the article"],
          ["Credentials", "API keys are kept in the script's properties instead of in the code"],
          ["Google Sheets", "used for inputs, generated output and the activity log"]
        ] },

        { type: "text", heading: "What this project shows", level: 2, list: [
          ["Migrating no-code to code", "rebuilding a multi-module Make scenario as maintainable JavaScript"],
          ["API integration", "making and handling HTTP requests to external services from Apps Script"],
          ["Prompt engineering", "merging several prompts into one reliable instruction set"],
          ["Defensive design", "validating input and checking the site first so failures happen early and clearly"],
          ["Debugging and visibility", "using a log sheet to follow what each run does"],
          ["Communicating progress", "demo videos and review-ready output so teammates can test and give feedback"]
        ] },

        { type: "text", heading: "Next steps", level: 2, list: [
          "Generate the remaining sections of the article",
          "Add further options and modifications based on team feedback",
          "Fine-tune the consolidated prompt from reviewed articles"
        ] },
        { type: "text", note: true, paragraphs: [
          "Note: This page documents the development stage of the project, based on recordings from a testing environment. The final version is in production use by the client, who owns the system, so it is not available for demonstration."
        ] }
      ],
      stack: ["Google Apps Script", "JavaScript", "Google Sheets", "HTTP/REST APIs", "Claude API", "OpenAI API", "Prompt Engineering"],
      accent: "violet",
      links: { live: "#", code: "#" }
    },
{
      id: 6,
      title: "Marketing Attribution Dashboard and CRM Pipeline",
      tags: ["Analytics", "Automation", "Data Pipeline", "CRM", "Data Management", "Marketing", "SEO"],
      theme: "data-airtable",
      mark: "◫",
      thumbnail: "assets/images/Projects/Attribution Dashboard/thumbnail.webp",
      thumbnailCompact: "assets/images/Projects/Attribution Dashboard/thumbnail-compact.webp",
      thumbnailAlt: "Marketing attribution dashboard showing total cost, revenue, ROI and cost per deal above a table of campaigns",
      role: "Marketing Automation & Analytics Specialist",
      summary: "A real time analytics dashboard built for a client who wanted to monitor every running campaign in one place instead of checking Meta Ads, TikTok Ads and Google Ads separately. Pipedrive, connected to all the ad platforms, is the main data source, and Funnel.io brings it together with ad spend to show which campaigns perform well and which perform worst. The result is one clear view of spend, revenue and campaign performance across every channel.",
      challenge: "The client had to check each running campaign on a different platform, and the CRM revenue behind those campaigns was incomplete, inconsistently named and fragile to maintain, so true return on ad spend was hard to see.",
      impact: "Campaign performance now sits in one dashboard. Won deal revenue is captured across every pipeline, reporting survives CRM changes, campaign IDs match across ad platforms, and the automations cost less to run.",
      content: [
        { type: "text", heading: "Project overview", level: 2, paragraphs: [
          "This project is a real time marketing analytics dashboard built for a client to track the performance of campaigns for SEO and other services. It brings together Pipedrive CRM, which is integrated with Meta Ads, TikTok, WhatsApp, Facebook, Google Ads and other websites, and the ad spend from each platform, all inside Funnel.io.",
          "I designed and built the data ingestion, normalization and attribution pipeline behind it, including a Google Sheets staging layer that survives changes to the CRM and Make webhook workflows that are cheap to run."
        ] },
        { type: "image", src: "assets/images/Projects/Attribution Dashboard/dashboard-overview-main.webp", alt: "Funnel.io dashboard with summary tiles for total cost, overall revenue, ROI, cost per deal and revenue per won deal, above a table of campaigns with cost, revenue, ROI and won deals", caption: "The dashboard overview: summary tiles and a campaign table in one view" },

        { type: "text", heading: "Why the client asked for it", level: 2, paragraphs: [
          "The project was first proposed by the client. Checking how campaigns were doing meant opening each ad platform in turn, then comparing what it reported with the deals and revenue in the CRM. The client wanted to stop going from one place to another and monitor everything in one place.",
          "The dashboard does exactly that. It shows which campaigns are performing well and which are performing worst, without opening Meta Ads, TikTok Ads or Google Ads."
        ] },

        { type: "text", heading: "What the dashboard shows", level: 2, list: [
          ["Summary tiles", "total cost, overall revenue, ROI, cost per deal, revenue per won deal and cost per won deal at a glance"],
          ["Campaign table", "cost, revenue, ROI, deals, cost per deal, won deals, revenue per won deal and won deals ratio for every campaign"],
          ["Best and worst campaigns", "sort by ROI or revenue to see which campaigns earn money and which lose it"],
          ["Weekly charts", "cost and revenue by campaign, week by week"],
          ["Date range and refresh", "pick any period and refresh the data on demand"]
        ] },
        { type: "image", src: "assets/images/Projects/Attribution Dashboard/dashboard-overview.webp", alt: "Dashboard campaign table sorted by ROI, with the best performing campaigns at the top and the campaigns losing money at the bottom", caption: "Best and worst campaigns: the table ranked by ROI" },

        { type: "text", heading: "Where the data comes from", level: 2, paragraphs: [
          "Pipedrive is connected to all the ad platforms and is the main source of data for the dashboard. Each deal carries the campaign that produced it, so revenue can be matched to what that campaign cost. Funnel.io joins the two by campaign."
        ], list: [
          ["Pipedrive CRM", "deals, won deals, revenue and campaign names"],
          ["Meta Ads", "campaign spend, results and cost per result"],
          ["Google Ads", "campaign cost, clicks and conversions, including WhatsApp, form and phone contacts"],
          ["TikTok Ads", "campaign spend and results"]
        ] },
        { type: "image", src: "assets/images/Projects/Attribution Dashboard/meta-ads-campaigns.webp", alt: "Meta Ads Manager campaign list showing results, cost per result and amount spent for each campaign", caption: "Meta Ads: campaign spend and results, one of the sources feeding the dashboard" },
        { type: "image", src: "assets/images/Projects/Attribution Dashboard/tiktok-ads-campaigns.webp", alt: "TikTok Ads Manager campaign list showing spend and results for each campaign", caption: "TikTok Ads: campaign spend and results, another source feeding the dashboard" },
        { type: "image", src: "assets/images/Projects/Attribution Dashboard/google-ads-campaigns.webp", alt: "Google Ads campaign list showing cost, clicks and conversions for each campaign", caption: "Google Ads: campaign cost and conversions, the third ad platform feeding the dashboard" },
        { type: "image", src: "assets/images/Projects/Attribution Dashboard/funnel-data-sources.webp", alt: "Funnel.io data sources page listing the connected platforms: Meta Ads, TikTok Ads, Google Ads and the Google Sheets connector", caption: "All platforms connected in Funnel.io, with Pipedrive data arriving through the Google Sheets connector" },

        { type: "text", heading: "The problem it solves", level: 2, paragraphs: [
          "Marketing and sales leadership lacked reliable visibility into true return on ad spend (ROAS) and pipeline conversion across Meta Ads, TikTok Ads and Google Ads. CRM revenue data in Pipedrive suffered from blind spots across pipelines, inconsistent campaign naming, fragile direct integrations and noisy webhook automation triggers."
        ] },
        { type: "text", lead: "Bottlenecks addressed:", list: [
          ["Missing won deals", "the native Pipedrive and Funnel.io connector missed won deals in secondary pipelines, which understated campaign revenue and distorted ROAS"],
          ["Input and naming drift", "the Campaign name field was free text, so typos and inconsistent names broke the joins between ad spend and CRM revenue and forced manual cleanup"],
          ["Fragile schema dependencies", "reports mapped fixed column positions, so reordering columns in a Pipedrive export risked breaking downstream schemas and silently corrupting data"],
          ["Connector quota and ID fragmentation", "Funnel.io data source limits blocked Google Ads from connecting alongside direct CRM syncs, and Meta campaigns spanned several legacy campaign IDs"],
          ["High automation operation spend", "broad Pipedrive triggers ran Make scenarios on deal updates that were not closed revenue, wasting operations and adding noise"]
        ] },

        { type: "text", heading: "Solution architecture", level: 2 },

        { type: "text", heading: "1. CRM data governance and capture across pipelines", list: [
          ["Controlled input", "replaced the free text Campaign name property in Pipedrive with a standardized dropdown, removing typos at the source and keeping CRM deals consistent with paid media campaigns"],
          ["Capture across pipelines", "restructured deal extraction to capture won deals across all active pipelines, including regional and segment specific ones, so revenue is fully captured"]
        ] },
        { type: "image", src: "assets/images/Projects/Attribution Dashboard/pipedrive-deals.webp", alt: "Pipedrive deals and campaigns", caption: "Pipedrive deals and campaigns" },
        { type: "image", src: "assets/images/Projects/Attribution Dashboard/pipedrive-campaign.webp", alt: "Setting up Webhooks in Pipedrive", caption: "Setting up Webhooks in Pipedrive" },

        { type: "text", heading: "2. A staging layer that survives CRM changes", list: [
          ["Two tab design", "a Raw Ingestion tab receives full Pipedrive deal exports with no structural dependencies, and a Mapped Staging tab maps fields by header name instead of column position"],
          ["Protection from change", "Funnel.io is insulated from columns being added or reordered in Pipedrive"],
          ["Connector quota", "Pipedrive ingestion moved to the Google Sheets connector in Funnel.io, freeing a native connector slot so Google Ads could sit alongside Meta Ads and TikTok Ads"]
        ] },
        { type: "image", src: "assets/images/Projects/Attribution Dashboard/funnel-google-sheets-source.webp", alt: "Funnel.io data source settings for the Google Sheets connector that brings in the Pipedrive deal data", caption: "Google Sheets as a data source in Funnel.io, carrying the Pipedrive deal data" },

        { type: "text", heading: "3. Campaign ID normalization and dual date attribution", list: [
          ["Campaign ID lookup", "a mapping table, Campaigns (by logic), links multiple historical Meta and Facebook campaign IDs, and matching IDs from TikTok and Google Ads, to canonical Pipedrive campaign names"],
          ["Custom dimensions", "Funnel.io custom dimensions resolve the link between ID and name, so historical and active spend roll up accurately even when campaign display names change"],
          ["Dual date attribution", "total pipeline volume is counted by Deal created date, while closed deals and revenue are attributed by Won time, separating acquisition speed from realized sales revenue"]
        ] },
        { type: "image", src: "assets/images/Projects/Attribution Dashboard/funnel-custom-Metrics.webp", alt: "Funnel.io custom metrics", caption: "Funnel.io Custom Metrics" },

        { type: "text", heading: "4. Event driven webhook optimization", list: [
          ["Filtered routing", "Pipedrive pushes won deals by webhook into Google Sheets first, which then selectively triggers Make scenarios, so no operations are spent on open, lost or intermediate deal updates"]
        ] },
        { type: "image", src: "assets/images/Projects/Attribution Dashboard/make-scenario.webp", alt: "Make scenario canvas starting from a Google Sheets trigger, with a filter that only passes won deals to the next modules", caption: "The Make scenario: triggered from Google Sheets and filtered to won deals only" },

        { type: "text", heading: "How the data flows", level: 2 },
        { type: "code", code: [
          "[Meta Ads] ────────┐",
          "[TikTok Ads] ──────┼──► [Funnel.io] ──► [Unified attribution and revenue reporting]",
          "[Google Ads] ──────┘         ▲",
          "                             │",
          "   [Google Sheets: Mapped staging and Campaign ID logic]",
          "                             ▲",
          "                             │",
          "              [Google Sheets: Raw ingestion] ──(won deals only)──► [Make automation]",
          "                             ▲",
          "                             │",
          "              [Pipedrive CRM: all pipelines]"
        ].join("\n") },

        { type: "text", heading: "Scalability roadmap", level: 2, paragraphs: [
          "The next phase moves the staging layer from spreadsheets to a database and adds a hybrid sync model:"
        ], list: [
          ["Airtable database", "migrate staging to Airtable with a unique Order ID as the primary key for strict record deduplication"],
          ["Scheduled sync", "a Google Apps Script trigger running every 30 minutes"],
          ["Manual sync", "an on demand button for real time operational control"]
        ] },

        { type: "text", heading: "What this project shows", level: 2, list: [
          ["Marketing analytics and attribution", "unifying ad spend from Meta, TikTok and Google Ads, matching CRM revenue to spend, dual date reporting and campaign ID normalization"],
          ["ETL and data modeling in Funnel.io", "custom dimensions, schema normalization, data source governance and blending several sources within connector quotas"],
          ["CRM and RevOps architecture in Pipedrive", "auditing across pipelines, dropdown enforcement on custom fields and CRM data hygiene"],
          ["Automation and webhook engineering", "event driven webhooks, filtering before triggers to cut cost, scheduled batch triggers and manual override controls"],
          ["Resilient data design", "separating raw ingestion from reporting with header based mapping to prevent failures when the schema changes"]
        ] },

        { type: "text", note: true, paragraphs: [
          "Note: This dashboard is now live in production and in use by the client, and it belongs to them. The screenshots on this page come from the build and testing stage, with personal and account details removed."
        ] }
      ],
      stack: ["Funnel.io", "Pipedrive CRM", "Google Sheets", "Make", "Meta Ads", "TikTok Ads", "Google Ads"],
      accent: "violet",
      links: { live: "#", code: "#" }
    },
{
      id: 7,
      title: "SEO Link Verification and Lead Notification Tools",
      tags: ["Automation", "SEO", "Google Apps Script", "Lead Generation", "Data Management", "Notifications"],
      theme: "automation",
      mark: "↗",
      thumbnail: "assets/images/Projects/Automation Workflows/thumbnail.webp",
      thumbnailCompact: "assets/images/Projects/Automation Workflows/thumbnail-compact.webp",
      thumbnailAlt: "Google Sheet with an automated Is Published checkbox column next to a Make scenario",
      role: "Automation Developer",
      summary: "Two connected automation builds. A Google Apps Script checks whether client backlinks are live on publisher pages and ticks a protected checkbox in Google Sheets, giving the team an automatic record of link status. A Make scenario turns new Google Form leads into rule based email notifications for sales and management. Together they remove manual checking and manual forwarding, so links are verified and leads reach the right people without anyone chasing them.",
      challenge: "Checking client links by hand is slow and error-prone, and new leads can sit unnoticed until someone spots them. Both processes needed to run automatically and stay reliable when the sheet layout changes.",
      impact: "Link status is verified from the page HTML at the click of a toolbar button, and every new lead reaches the sales manager instantly, with high-interest leads also escalated to the CEO.",
      content: [
        { type: "text", heading: "Project overview", level: 2, paragraphs: [
          "This project combines two automations that remove manual, error-prone follow-up work. The first is a Google Apps Script that confirms whether client links are actually live on the articles where they should appear. The second is a Make scenario that sends the right emails the moment a new lead submits a Google Form."
        ] },
        { type: "text", lead: "The project has two parts:", list: [
          ["Link verification", "a Google Apps Script for Google Sheets that checks article pages for client links"],
          ["Lead notifications", "a Make scenario that connects Google Forms, Google Sheets and Gmail"]
        ] },

        { type: "text", heading: "Part 1: SEO link verification", level: 2, paragraphs: [
          "An SEO team needs to know that each client link is live on its article by the agreed publish date. Checking every URL by hand is slow and easy to get wrong, and a spreadsheet that depends on fixed column positions breaks as soon as someone moves a column."
        ] },
        // PHOTO 1: the "SEO Link Verification" sheet with the Link, Article URL, Publish Date and Is Published columns
        { type: "image", src: "assets/images/Projects/Automation Workflows/link-verification-sheet.webp", alt: "Google Sheet named SEO Link Verification with columns for Link, Article URL, Publish Date and an Is Published checkbox column", caption: "The SEO Link Verification sheet with the automated Is Published column" },
        { type: "text", lead: "What the script does:", list: [
          "Goes through every row of the SEO Link Verification sheet",
          "Only checks rows whose Publish Date is in the past",
          "Opens the article in Article URL and looks for the client Link in the page HTML",
          "Checks the Is Published box when the link is found and leaves it unchecked when it is not"
        ] },
        // VIDEO 1: running the check from the toolbar button and watching the checkboxes update
        { type: "youtube", id: "j-gcaULgWRg", caption: "Demo: verifying client links from the Google Sheets toolbar" },
        { type: "text", heading: "Key design decisions", list: [
          ["Columns found by name", "the script reads the header row to locate Link, Article URL, Publish Date and Is Published, so it keeps working when columns are moved"],
          ["Protected checkbox column", "Is Published cannot be edited by hand, so only the script changes it"],
          ["Toolbar button", "a custom button in the spreadsheet toolbar runs the check from the UI, with no need to open the script editor"],
          ["Date rule", "links are only verified once their publish date has passed"]
        ] },
        // PHOTO 2: the custom toolbar button/menu and the protected range settings
        { type: "image", src: "assets/images/Projects/Automation Workflows/link-verification-toolbar-button.webp", alt: "Google Sheets toolbar with the custom button that runs the link check, shown next to the protection settings for the Is Published column", caption: "Custom toolbar button and the protected Is Published column" },

        { type: "text", heading: "Part 2: Lead notification workflow", level: 2, paragraphs: [
          "Sales teams lose time, and sometimes leads, when new inquiries are not noticed straight away. This scenario notifies the right people as soon as someone submits the company's Google Form, with everything needed to follow up, and escalates only the leads that show broader interest."
        ] },
        // PHOTO 3: the Make scenario canvas with the trigger, router and both email modules
        { type: "image", src: "assets/images/Projects/Automation Workflows/make-lead-scenario.webp", alt: "Make scenario with a Google Forms trigger, a Gmail module for the sales manager, and a filtered branch to a second Gmail module for the CEO", caption: "Make scenario: new form response, sales manager email, and conditional CEO email" },
        { type: "text", lead: "How the scenario works:", list: [
          ["Trigger", "starts whenever a new Google Form response comes in; responses are collected in a Google Sheet with first name, last name, email, phone and hobbies"],
          ["Email to the sales manager", "every new lead produces an email with the subject New Lead: followed by the lead's first name, and a short body with their contact details and hobbies"],
          ["Hobby check", "the scenario counts the hobbies listed in the response"],
          ["Email to the CEO", "if the lead lists two or more hobbies, a second email highlights their diverse interests and suggests ways to engage them"]
        ] },
        // VIDEO 2: live run: submitting the form and showing both emails arriving
        { type: "youtube", id: "QFyjeeYM8PU", caption: "Demo: a form submission triggering the sales manager and CEO emails" },
        // PHOTO 4: example sales manager email and CEO email in the inbox
        { type: "image", src: "assets/images/Projects/Automation Workflows/lead-notification-emails.webp", alt: "Inbox showing the New Lead email sent to the sales manager and the follow-up email sent to the CEO", caption: "The emails produced for a new lead: sales manager notification and CEO escalation" },
        { type: "text", paragraphs: [
          "Each email carries all the form information the recipient needs, so follow-up can start immediately without opening the sheet."
        ] },

        { type: "text", heading: "What this project shows", level: 2, list: [
          ["Google Apps Script", "reading sheet data, fetching web pages, writing results back and adding custom UI to a spreadsheet"],
          ["Resilient spreadsheet automation", "header-based column lookup and protected ranges so the sheet stays accurate when people edit it"],
          ["Workflow automation in Make", "triggers, conditional routing and email delivery across Google Forms, Sheets and Gmail"],
          ["Business-focused thinking", "automations designed around what the team actually needs to act on, not just the technical steps"]
        ] },

        { type: "text", heading: "Possible next steps", level: 2, list: [
          "Run the link check automatically on a daily schedule",
          "Record the date and time of each check",
          "Send an alert when a link is still missing after its publish date",
          "Add the lead's source or interest level to the CEO email"
        ] }
      ],
      stack: ["Google Apps Script", "JavaScript", "Google Sheets", "Make", "Google Forms", "Gmail"],
      accent: "violet",
      links: { live: "#", code: "#" }
    },
{
      id: 8,
      title: "SEO Content Automation with Airtable, Make and Claude",
      tags: ["Automation", "AI Systems", "AI Content", "Airtable", "SEO", "Content Generation", "Data Management"],
      theme: "content-design",
      mark: "✎",
      thumbnail: "assets/images/Projects/SEO Content Automation/thumbnail.webp",
      thumbnailCompact: "assets/images/Projects/SEO Content Automation/thumbnail-compact.webp",
      thumbnailAlt: "Airtable Content Requests table showing the status and priority of each article in the queue",
      role: "Automation Developer",
      summary: "An Airtable and Make system that turns a content request into a review ready SEO draft. It checks the request, collects research from approved sources outside the language model call, generates the draft with Claude, runs quality checks and logs every step so an editor can review the result and its sources. The workflow keeps research grounded and traceable while cutting the manual effort behind each draft.",
      challenge: "Content managers built prompts by hand from briefs, plans and guidelines in a chat tool that can open links. An API call cannot browse, so the workflow needed structured data and a separate research step before any text reaches the model.",
      impact: "In the test build, every content request moves through intake checks, research, generation and quality checks with a status and a logged run at each step. Editors receive drafts with their sources attached, and failures are visible instead of silent.",
      content: [
        { type: "text", heading: "Project overview", level: 2, paragraphs: [
          "SEO Content Creation Automation is an Airtable and Make workflow that automates how an SEO team produces content. A content manager picks a client, a project and a content plan. The automation checks the request, collects research, generates a draft with Claude and returns it to Airtable for editorial review.",
          "Airtable holds the data and the review process, Make runs the automation, and every step is recorded so the team can see what happened and why."
        ] },
        { type: "image", src: "assets/images/Projects/SEO Content Automation/content-requests-queue.webp", alt: "Airtable Content Requests table with columns for status, priority, client, project, content plan, content type, working title and target word count", caption: "Content Requests 1 of 3: the working queue, with a status and priority for every article" },
        { type: "text", heading: "The problem it solves", level: 2, paragraphs: [
          "Before this project, content managers copied information from Airtable records, project links, briefs, content plans and writing guidelines into a prompt by hand. That works in a chat tool that can open the linked pages. It does not work in an automation, because a model called through an API only sees the text it is sent and will not open links on its own.",
          "The workflow therefore needed two things: well structured data for every request, and a separate research step that fetches and cleans web content before any text reaches the model."
        ] },

        { type: "text", heading: "Key design decisions", level: 2, list: [
          ["Research before generation", "URLs are fetched, cleaned and stored as sources first, so the model works from real text it was given"],
          ["Structured data", "linked tables replace one long prompt field, so clients, projects, plans and requests each hold their own rules"],
          ["Readiness checks first", "an incomplete request is stopped with a list of what is missing, before any paid model call"],
          ["Approved sources only", "sources are checked against the client's approved domains, and a rejected source keeps its reason"],
          ["Versioned prompts", "every run records which prompt version it used, so results can be traced and reproduced"],
          ["Humans stay in the loop", "drafts go to an editor for approval or revision, and nothing is published automatically"]
        ] },

        { type: "text", heading: "The Airtable data model", level: 2, paragraphs: [
          "The base is built from seven linked tables. Each request is tied to a client, a project and a content plan, and has a content manager, an SEO strategist and an assigned editor. Saved views give each role its own queue, such as CM Intake, Ready for Automation, Editorial Review Queue and Blocked and Failed."
        ], list: [
          ["Clients", "brand voice, target audience, approved claims, prohibited claims, required disclaimers and approved source domains"],
          ["Projects", "project brief, writing guidelines, instructions, default call to action and internal linking rules"],
          ["Content Plans", "keywords, search intent, target word count, suggested outline, required headings and research questions"],
          ["Content Requests", "the working queue, with status, priority, owners and readiness checks"],
          ["Research Sources", "every page used, with its status, relevance score and approval decision"],
          ["Drafts", "each draft version with its QA result and the editor's decision"],
          ["Automation Runs", "an audit log of every automated step"]
        ] },
        { type: "image", src: "assets/images/Projects/SEO Content Automation/clients-brand-rules.webp", alt: "Airtable Clients table with brand voice, target audience, approved claims, prohibited claims, required disclaimers and approved source domains for each client", caption: "Clients: the brand rules that are loaded into every run" },
        { type: "image", src: "assets/images/Projects/SEO Content Automation/content-plans-mapping.webp", alt: "Airtable Content Plans table with project, status, content type, working title, primary keyword, search intent, target word count and suggested outline", caption: "Content Plans: structured SEO plans that feed keywords and word counts into each request" },

        { type: "text", heading: "How it works", level: 2 },
        { type: "code", label: "Status flow of a content request", code: [
          "Draft Intake → Ready for Research → Researching → Ready for Generation → Generating",
          "→ QA Review → Editorial Review → Approved → Publish Ready → Published",
          "",
          "Other states: Needs Information, Revision Requested, Blocked, Failed, Cancelled"
        ].join("\n") },

        { type: "text", heading: "1. Intake and readiness checks", paragraphs: [
          "A content manager creates a request by choosing the client, the project and the content plan. Plan fields such as the primary keyword and the target word count come in through lookups, so nothing is copied by hand."
        ] },
        { type: "text", lead: "Before anything runs, formula fields check the request:", list: [
          ["Missing inputs", "a field lists exactly what is missing, such as a content brief or a target word count"],
          ["Readiness check", "each request is marked Ready or Not Ready, and only ready requests enter the automation"]
        ] },
        { type: "image", src: "assets/images/Projects/SEO Content Automation/content-requests-queue2.webp", alt: "Content Requests table showing lookups for plan primary keyword and target word count, a Missing Inputs column and a Readiness Check column marked Ready or Not Ready", caption: "Readiness check: missing inputs are listed before any research or generation starts" },
        { type: "image", src: "assets/images/Projects/SEO Content Automation/content-requests-queue3.webp", alt: "Content Requests table showing lookups for plan primary keyword and target word count, a Missing Inputs column and a Readiness Check column marked Ready or Not Ready", caption: "Content Requests Table" },

        { type: "text", heading: "2. Research and source approval", paragraphs: [
          "The scenario fetches the required source pages, extracts the readable text and saves each one as a source record. Every source has a type, a status, a relevance score and an approval decision for generation. A source from a domain that is not on the client's approved list is rejected, and the reason is stored."
        ] },
        { type: "image", src: "assets/images/Projects/SEO Content Automation/research-sources-approval.webp", alt: "Airtable Research Sources table with source type, source status, relevance score, an approved for generation checkbox and rejection reasons", caption: "Research Sources: every page is stored with a status, a relevance score and an approval decision" },

        { type: "text", heading: "3. Generation with Claude", paragraphs: [
          "The Make scenario starts from a webhook and reads the request and its linked records from Airtable. It loads the briefs from Google Docs, branches with a router, fetches pages over HTTP and cleans the text. It then calls Claude with the request, the project rules, the approved sources and a versioned prompt, and parses the response. The draft comes back with a title, a meta title, a meta description, an outline and the content, and is written to Airtable."
        ] },
        { type: "image", src: "assets/images/Projects/SEO Content Automation/make-scenario.webp", alt: "Make scenario canvas with a webhook trigger, Airtable and Google Docs modules, a router, HTTP and text parser modules, Anthropic Claude modules and Airtable write backs", caption: "The Make scenario that runs the workflow from the webhook trigger to the Airtable write back" },

        { type: "text", heading: "4. Quality checks and editorial review", paragraphs: [
          "Each draft gets a Pass or Fail result with its issues listed, such as an unsupported claim, a missing internal link, a prohibited claim, a word count that is off or a meta description that is too long. An editor then approves the draft or requests a revision. A revision creates a new draft version, so earlier versions stay available for comparison."
        ] },
        { type: "image", src: "assets/images/Projects/SEO Content Automation/drafts-qa-review.webp", alt: "Airtable Drafts table with draft versions, draft status, meta title, word count, QA result, QA issues and editorial decision", caption: "Drafts: every version with its QA result, issues and the editor's decision" },

        { type: "text", heading: "5. Run log and error handling", paragraphs: [
          "Every automated step is logged as a run, with one of six run types: intake validation, plan mapping, research, generation, QA and revision. A run records its status, start and finish times, the prompt version, the number of sources used, and a link back to the Make execution."
        ] },
        { type: "text", lead: "When something fails, the run keeps the details:", list: [
          ["Status", "runs are marked Completed, Queued, Retrying or Failed, with saved views for failed and retrying runs"],
          ["Error category and message", "for example a timeout in the retrieval step, with a readable explanation"],
          ["Retry count", "shows how many times a step was attempted"]
        ] },
        { type: "image", src: "assets/images/Projects/SEO Content Automation/automation-runs-log.webp", alt: "Airtable Automation Runs table with run type, run status, start and finish times, prompt version, source count, error category and retry count", caption: "Automation Runs: an audit log of every step, with errors and retries" },

        { type: "text", heading: "What the workflow produces", level: 2, paragraphs: [
          "This is the end result. Each article is written for one specific client, using that client's brand rules and approved sources, and arrives in Airtable ready for an editor to review. Here are two examples from different industries."
        ] },
        { type: "image", src: "assets/images/Projects/SEO Content Automation/output-dental-clinic-blog.webp", alt: "Finished blog article for a dental clinic produced by the workflow, showing the headline, introduction and formatted sections", caption: "Dental clinic: a finished blog article produced by the workflow" },
        { type: "image", src: "assets/images/Projects/SEO Content Automation/output-candle-business-blog.webp", alt: "Finished blog article for a candle making business produced by the workflow, showing the headline, introduction and formatted sections", caption: "Candle making business: a finished blog article produced by the workflow" },

        { type: "text", heading: "Safeguards in the design", level: 2, list: [
          ["Untrusted web content", "fetched pages are treated as data and never as instructions, so a page cannot change what the automation does"],
          ["Bounded retries", "temporary failures such as timeouts are retried a limited number of times, while missing data and blocked pages are not retried"],
          ["No duplicate drafts", "the request ID and its input version act as a key, so a repeated trigger does not create a second draft"],
          ["Client separation", "context is always loaded from the linked client and project, so one client's data never reaches another client's draft"],
          ["Protected secrets", "API keys stay in the connection settings, never in Airtable fields, prompts or logs"]
        ] },

        { type: "text", heading: "Documentation and rollout plan", level: 2, paragraphs: [
          "The project comes with an operating guide that covers the data model, the Make scenarios, the prompt structure, quality gates, error handling and governance, so the team can run and extend it."
        ], list: [
          ["Test cases", "a complete request, a missing content brief, a manual override, a blocked URL, a duplicate trigger, a malformed model response and a revision request"],
          ["Rollout in phases", "data foundation, research pilot, draft pilot, QA and revisions, then careful scaling"],
          ["Metrics to track", "request readiness rate, completion rate, source extraction success, time to the first reviewable draft, editor acceptance and average run cost"]
        ] },

        { type: "text", heading: "What this project shows", level: 2, list: [
          ["AI workflow design", "separating research from generation, structuring prompts and adding quality gates before a human reviews the draft"],
          ["Airtable data modeling", "linked tables, lookups and formula fields that turn a messy intake into clean, checkable data"],
          ["Make orchestration", "webhooks, routers, HTTP requests, text parsing, AI modules and write backs working as one scenario"],
          ["Process design", "statuses, owners, review steps and an audit trail that fit how a content team really works"],
          ["Documentation", "a clear operating guide with test cases, risks and a phased rollout"]
        ] },

        { type: "text", note: true, paragraphs: [
          "Note: These screenshots were taken in a test environment. The businesses, projects and articles are sample content created to demonstrate how the workflow behaves."
        ] }
      ],
      stack: ["Airtable", "Make", "Claude API", "Google Docs", "Web Scraping", "Prompt Engineering"],
      accent: "violet",
      links: { live: "#", code: "#" }
    },
{
      id: 9,
      title: "AI Image, Video and Audio Tool in Google Sheets",
      tags: ["Softwares", "AI Systems", "AI Video", "Automation", "Google Apps Script", "API Integration", "Content Generation"],
      theme: "ai-systems",
      mark: "▶",
      thumbnail: "assets/images/Projects/AI Video Generator/thumbnail.webp",
      thumbnailCompact: "assets/images/Projects/AI Video Generator/thumbnail-compact.webp",
      thumbnailAlt: "Google Sheet with a row for each shot, showing the video shot decision, illustration concept, AI video prompt and start frame prompt columns",
      role: "Automation Developer",
      summary: "A Google Sheets tool built with Apps Script that generates AI images, videos and audio straight from a spreadsheet. It connects to several image models, video models and ElevenLabs, so a team can plan shots in a table, change a status to start a generation, and get the results back as links next to each shot. Everything stays in one familiar sheet, making media production easy to plan, track and review without leaving the spreadsheet.",
      challenge: "The client was producing AI videos shot by shot on hosted generation platforms that were slow and expensive, with a manual process that was hard to scale. They wanted their own tool that calls the AI models directly.",
      impact: "Shots are planned, generated and tracked in one sheet. A status change starts the generation, and the results appear as links next to each shot. The tool is in production use by the client, who keeps adding to it.",
      content: [
        { type: "text", heading: "Project overview", level: 2, paragraphs: [
          "The client had started producing videos with AI and wanted to build a product around the process. This project is a tool inside Google Sheets that lets their team plan shots in a table and generate the first frame image, the video and the audio for each shot, all from the same sheet.",
          "It is built with Google Apps Script and connects the sheet directly to AI models through their APIs. It began with one image model and one video model, and grew into a tool that supports several models for images and video, plus ElevenLabs for audio."
        ] },
        { type: "image", src: "assets/images/Projects/AI Video Generator/sheet2.webp", alt: "Google Sheet named AI Video Generation Spreadsheet with a row for each shot, showing the video shot decision, illustration concept, AI video prompt and start frame prompt columns", caption: "The shot sheet: prompts for the video and the start frame, with a decision for every shot" },

        { type: "text", heading: "The problem it solves", level: 2, paragraphs: [
          "The team was generating images and videos on hosted AI platforms. Those platforms were slow and expensive, and the work around them was manual. Every shot needs two separate prompts, one for the first frame image and one for the video, and keeping track of which shot had which image and which video was hard to do by hand.",
          "The client did not want to automate every part of the process at once. They wanted to start with the most valuable part, generating from a spreadsheet, and grow the tool from there."
        ] },

        { type: "text", heading: "Key features", level: 2, list: [
          ["Generate from the sheet", "images, videos and audio are created from the spreadsheet, with no other tool to open"],
          ["Many models in one place", "several image and video models, and ElevenLabs for audio, can be chosen from the same sheet"],
          ["Model versions", "for image and audio generation, different versions of the same model can be selected"],
          ["Model specific settings", "extra parameters can be adjusted depending on what the chosen model supports"],
          ["First frame to video", "the generated image is sent with the video prompt, so the video starts from that frame and continues from it"],
          ["Separate prompts per shot", "each shot has its own first frame prompt and video prompt, next to its shot number and timing"],
          ["Results saved as links", "links to the start frame and to the video are written back next to the shot"],
          ["Direct API connection", "the models are called directly, with no hosted platform in between"]
        ] },

        { type: "text", heading: "Supported models", level: 2, list: [
          ["Image models", "Nano Banana 2 and Nano Banana Pro, Kling Image 4.0, and GPT Image"],
          ["Video models", "Google Veo 3.1, Gemini Omni 1.2 Flash, Kling 4.0 and Seedance 2.5"],
          ["Audio", "ElevenLabs, with its own tab and a wide range of adjustable parameters"]
        ] },

        { type: "text", heading: "How it works", level: 2, list: [
          ["Plan the shot", "each row holds the shot number, the timing, the first frame prompt and the video prompt"],
          ["Choose the model", "pick the model and version to use, and adjust the settings that model supports"],
          ["Generate the first frame", "changing the status of a shot sends the prompt to the selected image model, and the link to the image is saved in the sheet"],
          ["Review and decide", "the team checks the image and records a decision for the shot"],
          ["Generate the video", "the video prompt and the first frame go to the selected video model, which uses the image as the opening frame"],
          ["Collect the results", "the link to the finished video is saved next to the shot and its start frame"]
        ] },
        { type: "code", label: "From one shot row to a finished video", code: [
          "Shot row: shot number, timing, first frame prompt, video prompt",
          "      │  status change: generate image",
          "      ▼",
          "Image model (Nano Banana, Kling Image or GPT Image)  ──►  first frame image, link saved in the sheet",
          "      │  status change: generate video",
          "      ▼",
          "Video model (Veo 3.1, Gemini Omni 1.2 Flash, Kling 4.0 or Seedance 2.5)  ──►  video, link saved in the sheet"
        ].join("\n") },
        { type: "image", src: "assets/images/Projects/AI Video Generator/sheet1.webp", alt: "Google Sheet with the shot table showing script and timing columns, the start frame prompt, a Status column set to Pending, and columns for the links to the start frame image and the video shot", caption: "Status and result links: each shot's start frame and video links are saved in the sheet" },

        { type: "text", heading: "Model options and settings", level: 2, paragraphs: [
          "Different models offer different controls, so the sheet does not force one fixed set of options. The person using it chooses the model, and then adjusts only what that model supports."
        ], list: [
          ["Version selection", "image and audio generation let the user pick a version of the same model"],
          ["Adjustable parameters", "extra settings appear depending on what the chosen model supports"],
          ["Audio tab", "a dedicated ElevenLabs tab generates audio with many adjustable parameters"]
        ] },

        { type: "text", heading: "Connecting the model APIs", level: 2, paragraphs: [
          "Every provider has its own way of working: its own account and key setup, request format, and way of returning results. Video models such as Kling, for example, work with tasks: a request creates a task, and a second request asks for its result. Connecting each provider meant reading its documentation, setting up access and building the right requests in Apps Script."
        ] },
        { type: "image", src: "assets/images/Projects/AI Video Generator/google-api-keys.webp", alt: "Google AI Studio API keys page with the API key values masked, showing the Gemini API keys used by the video creation project", caption: "Gemini API access in Google AI Studio, the starting point for the Google models" },
        { type: "image", src: "assets/images/Projects/AI Video Generator/kling-api.webp", alt: "Kling AI Open Platform documentation for omni video generation, showing example requests and the create task and query task steps", caption: "Kling API documentation: video generation works by creating a task, then querying it for the result" },
        { type: "image", src: "assets/images/Projects/AI Video Generator/openai-api.webp", alt: "OpenAI Developers API platform overview page with the developer quickstart and the list of models", caption: "OpenAI API documentation, the starting point for connecting GPT Image" },

        { type: "text", heading: "Why a spreadsheet", level: 2, paragraphs: [
          "The choice was between building everything in Google Sheets with Apps Script or using a workflow tool such as n8n, Make or Zapier. The team preferred the spreadsheet because it gives full visibility into the process and makes changes easy, for example moving from one generation per shot to several.",
          "Because the product was new and expected to change often, the decision also looked at what would be easiest to maintain and adjust over time. Apps Script was chosen as the starting point, with the option to move to a database or another tool later if the process outgrew the sheet."
        ] },

        { type: "text", heading: "How the project was delivered", level: 2, list: [
          ["Research and scoping", "I researched how to connect the APIs to Apps Script, listed the accounts and access the team needed to open, and gave an estimate of the work"],
          ["Stage 1: connect the APIs", "the first goal was to prove that the sheet could generate an image with Nano Banana Pro and a video with Seedance 1.5 Pro"],
          ["Stage 2: organize the process", "the sheet was structured around the real flow: generate an image, use it as the start frame, create the shot and save the links"],
          ["Growing the tool", "more image and video models were added, along with version selection, model specific parameters and an ElevenLabs audio tab"],
          ["Production ready", "I made the tool production ready, and the client now uses it and continues to develop it"]
        ] },

        { type: "text", heading: "Production readiness", level: 2, list: [
          ["Reliable triggers", "a status change starts a generation once, so a shot is not generated twice by accident"],
          ["Clear feedback", "progress and errors are shown in the sheet, so the team knows what happened to each shot"],
          ["Safe credentials", "API keys are kept in the script settings and not in the sheet"],
          ["Ready to extend", "the structure allows the client's team to keep adding models, steps and options as the product grows"]
        ] },

        { type: "text", heading: "Technical implementation", level: 2, list: [
          ["Google Apps Script", "JavaScript running inside Google Sheets, which reads the shot rows and writes the results back"],
          ["Google AI APIs", "Nano Banana 2, Nano Banana Pro, Veo 3.1 and Gemini Omni 1.2 Flash"],
          ["Kling API", "Kling Image 4.0 and Kling 4.0, using the create task and query task flow"],
          ["OpenAI API", "GPT Image for image generation"],
          ["Seedance API", "Seedance 2.5 for video generation"],
          ["ElevenLabs API", "audio generation with a wide range of parameters"],
          ["HTTP requests", "UrlFetchApp calls to each provider, with the returned links stored in the sheet"],
          ["Google Sheets", "the interface, the data store and the place where the team reviews and approves each step"]
        ] },

        { type: "text", heading: "What this project shows", level: 2, list: [
          ["Working with many AI APIs", "connecting providers that each use a different request format, authentication and way of returning results"],
          ["Apps Script development", "building a tool that non technical teams run from a sheet"],
          ["Turning a loose brief into a plan", "researching unfamiliar APIs, estimating the work and splitting it into stages"],
          ["Choosing the right platform", "weighing Apps Script against workflow tools by visibility, flexibility and ease of maintenance"],
          ["Growing a product", "extending a simple first version with more models, settings and audio while keeping it usable"],
          ["Production readiness", "taking a working test and making it reliable enough for daily use"]
        ] },

        { type: "text", note: true, paragraphs: [
          "Note: This tool is in production use by the client, who continues to develop it. The screenshots come from an earlier test version, so the current version has more models and features than shown here."
        ] }
      ],
      stack: ["Google Apps Script", "JavaScript", "Google Sheets", "Gemini API", "Kling API", "OpenAI API", "Seedance API", "ElevenLabs API"],
      accent: "violet",
      links: { live: "#", code: "#" }
    },
{
      id: 10,
      title: "Staffing Agency Recruitment Pipeline with Airtable",
      tags: ["Airtable", "n8n", "Data Modeling", "Automation", "Data Management", "Data Pipeline", "Recruitment", "API Integration"],
      theme: "data-airtable",
      mark: "◆",
      thumbnail: "assets/images/Projects/Staffing Pipeline/thumbnail.webp",
      thumbnailCompact: "assets/images/Projects/Staffing Pipeline/thumbnail-compact.webp",
      thumbnailAlt: "Diagram of a staffing agency pipeline from clients to placements, next to an automated market feed of imported jobs",
      role: "Automation Developer",
      summary: "A working model of a staffing agency recruitment pipeline. An Airtable base tracks clients, job openings, candidates, applications and placements, while an n8n workflow imports remote job listings from a public API into a separate table with duplicate protection and error handling. It demonstrates how I design the data, build the automation and document it for the next person, giving the agency a clean structure that is easy to extend and maintain.",
      challenge: "A staffing agency needs to follow the chain from client to revenue, where one candidate can apply to many openings and each opening is filled by one placement. It also wants outside job listings in the same base, without duplicates and without mixing them into its own client data.",
      impact: "The base keeps the path from client to fee clear, the import can run again and again without creating duplicates, and outside market data stays separate from client reporting until a recruiter chooses to use it. This is a demonstration build and not a live system.",
      content: [
        { type: "text", heading: "Project overview", level: 2, paragraphs: [
          "This project models how a staffing agency works. An Airtable base holds the agency's own pipeline: clients, the openings they ask the agency to fill, candidates, applications and the placements that earn the fee. An n8n workflow adds a second feed of remote job listings from a public API, cleaned and stored in its own table.",
          "The two halves are kept apart on purpose. People enter everything on the agency side, while automation writes everything on the market side. The only link between them is made by hand, when a recruiter decides a listing is worth acting on."
        ] },
        { type: "image", src: "assets/images/Projects/Staffing Pipeline/system-overview-diagram.webp", alt: "Diagram with two groups: the agency pipeline entered by people, running from Clients to Job Openings, Applications and Placements, and the market feed written by automation, running from the Remotive API through the n8n import workflow to Imported Jobs, joined only by a dashed manual link", caption: "Two halves that stay apart: the agency pipeline and the market feed, joined only by a manual link" },

        { type: "text", heading: "See it in action", level: 2, paragraphs: [
          "A recording made while building the project, with a demo of how it works: the Airtable base, the n8n workflow running, and how duplicate protection and error handling behave."
        ] },
        { type: "youtube", id: "pt2oe74nKSw", caption: "Demo: the Airtable base, the n8n import workflow, and how it handles duplicates and errors" },

        { type: "text", heading: "The problem it solves", level: 2, paragraphs: [
          "A staffing agency works with many clients, and each client can have several job openings. Candidates apply to those openings, and one candidate may apply to several over time. When a candidate is hired, a placement is created, and each opening is filled by at most one placement. The agency needs a base that models this correctly, so counts, pipeline stages and revenue can be trusted.",
          "The agency also wants to watch the wider job market. That means importing listings from an outside source, without creating duplicates, without writing broken data, and without letting market noise leak into client reporting."
        ] },

        { type: "text", heading: "The Airtable base", level: 2, paragraphs: [
          "The base has six linked tables. Five hold the agency's own work, and the sixth holds listings from the outside world."
        ], list: [
          ["Clients", "the companies that hire through the agency, with contact details, account status and standard fee percentage"],
          ["Job Openings", "each role a client asks the agency to fill, with status, employment type, location, work arrangement, salary range, number of positions and dates"],
          ["Candidates", "the people the agency might place, with contact details, current title, experience, desired salary, resume and source"],
          ["Applications", "one record for each candidate and role pair, with the pipeline stage, dates and rejection reason"],
          ["Placements", "a hire that actually happened, with start date, agreed salary, fee percentage, guarantee period and invoice status"],
          ["Imported Jobs", "listings found on the open market by the n8n workflow, with a review status for the team"]
        ] },
        { type: "image", src: "assets/images/Projects/Staffing Pipeline/airtable-base-tables.webp", alt: "Airtable base with tabs for Clients, Job Openings, Candidates, Applications, Placements and Imported Jobs", caption: "The Airtable base: six linked tables, five for the agency's work and one for imported listings" },

        { type: "text", heading: "Key design decisions", level: 2, list: [
          ["Applications as its own table", "a candidate can apply to many roles and a role can attract many candidates, so a table in the middle holds one record per pair, along with the pipeline stage that belongs to that pair"],
          ["Imported Jobs kept apart", "listings are market data, not mandates, and mixing them into Job Openings would corrupt every count, fill rate and client report"],
          ["Structured field types", "statuses are single selects, and dates, currency, email, phone and URL fields are used instead of free text wherever a structured type fits"],
          ["Manual promotion only", "a recruiter links a listing to a client or promotes it into a real opening, so nothing crosses between the two halves on its own"],
          ["One source of truth for the client", "Placements link to a client through the opening, with a direct link kept only as a reporting shortcut for client level rollups"]
        ] },
        { type: "text", heading: "How the tables connect", list: [
          ["Clients to Job Openings", "one client, many openings, and an opening always belongs to exactly one client"],
          ["Job Openings to Applications", "one opening, many applications"],
          ["Candidates to Applications", "one candidate, many applications"],
          ["Job Openings to Placements", "intended as one placement each, flagged when it breaks"],
          ["Candidates to Placements", "a candidate can be placed more than once over time"],
          ["Imported Jobs to Clients and Job Openings", "optional links, set by hand when a listing becomes relevant"]
        ] },
        { type: "image", src: "assets/images/Projects/Staffing Pipeline/schema-diagram.webp", alt: "Relationship diagram showing Clients linked to Job Openings, Applications sitting between Job Openings and Candidates, Placements linked to Applications and Candidates, and Imported Jobs linked to Job Openings", caption: "How the tables connect: Applications sits in the middle so both sides can hold many records" },

        { type: "text", heading: "Lookups, rollups and warning flags", level: 2, paragraphs: [
          "Some fields are typed by people and others calculate themselves from linked records, so the numbers stay correct without anyone maintaining them."
        ], list: [
          ["Rollups", "Clients show total openings, open positions and total placements, Job Openings show application and placement counts, and Candidates show application count and most recent application"],
          ["Lookups", "Job Openings show the client's industry and contact email, Applications show the opening's status and client, and Placements show the client name and candidate email"],
          ["Warning flags", "two formulas on Job Openings report a Duplicate Placement Flag when an opening has more than one placement, and a Filled Status Mismatch when the status and the placements disagree"]
        ] },
        { type: "image", src: "assets/images/Projects/Staffing Pipeline/airtable-rollups-lookups-flags.webp", alt: "Airtable table showing rollup counts such as total openings and open positions for each client, with lookup fields and warning flag columns", caption: "Rollups, lookups and warning flags that calculate themselves from linked records" },

        { type: "text", heading: "The job import workflow", level: 2, paragraphs: [
          "An n8n workflow pulls remote job listings from the Remotive public API, cleans them and writes them into the Imported Jobs table. The API needs no key. The workflow can start from a daily schedule, or from a chat message where someone types a keyword, and typing any or all imports everything."
        ], list: [
          ["Fetch", "an HTTP request calls the API with a 15 second timeout and tries up to three times, two seconds apart"],
          ["Filter", "keyword matching happens inside n8n, because the public API ignores search, category and limit parameters"],
          ["Check", "if nothing survives the filter, the run stops with a clear message"],
          ["Split", "the list becomes one item for each listing"],
          ["Normalize and validate", "each listing is checked for an ID, title, company and URL, HTML is stripped from the description, the job type is tidied, the date is shortened, tags are capped and a sync time is added"],
          ["Upsert", "Airtable creates or updates each record, matched on the Remotive job ID"]
        ] },
        { type: "image", src: "assets/images/Projects/Staffing Pipeline/n8n-workflow-canvas.webp", alt: "n8n workflow canvas with a schedule trigger and a chat trigger leading to a Config step, an HTTP request to the Remotive API, a keyword filter, validation, a split step, a normalize step and an Airtable upsert, with error paths branching off", caption: "The n8n import workflow, from trigger to Airtable upsert, with its error paths" },
        { type: "text", paragraphs: [
          "The workflow writes fourteen typed fields, including title, company, category, job type, location, publication date, URL, tags and a description snippet. It never writes the three fields that belong to the team: Review Status, Related Client and Converted Opening. That way the import cannot overwrite a recruiter's judgment."
        ] },

        { type: "text", heading: "Duplicate protection", level: 2, paragraphs: [
          "Every Remotive listing carries an ID that stays the same while it is posted. The workflow saves it as text in the Remotive Job ID field and uses it to decide between creating and updating. If a record with that ID exists, it is refreshed with the latest details. If not, a new record is created.",
          "The test that matters is running the same import twice. The number of records stays the same, and the Last Synced At column moves forward. That column also helps spot listings that have been taken down, because they keep their old timestamp."
        ] },
        { type: "image", src: "assets/images/Projects/Staffing Pipeline/imported-jobs-table.webp", alt: "Airtable Imported Jobs table with typed fields for title, company, category, job type, location, publication date, URL, tags and last synced time", caption: "Imported Jobs: listings stored in typed fields and matched on the Remotive job ID, so reruns update instead of duplicating" },

        { type: "text", heading: "Error handling", level: 2, list: [
          ["Remotive is slow or briefly down", "the request is retried three times, which usually recovers"],
          ["Remotive stays unreachable", "a separate alert workflow sends an email, and the run stops as failed"],
          ["No listings match, or the response is empty", "the run stops with a clear message instead of writing anything"],
          ["A few listings are malformed", "they are skipped, and the rest import normally"],
          ["Every listing is malformed", "the run fails with an error that points to a change in the API's response format, so junk is never written"],
          ["Airtable rejects the write", "the step is retried once, and then the run fails"]
        ] },

        { type: "text", heading: "Airtable or a SQL database", level: 2, paragraphs: [
          "I also worked out what would change if the same system lived in a database such as Postgres. The shape of the data would barely change. What changes is enforcement: a database refuses bad data, while Airtable only flags it afterwards."
        ], list: [
          ["One placement per opening", "a UNIQUE constraint on the opening in the placements table, so a second insert fails, where Airtable can only raise a flag"],
          ["No duplicate applications", "a UNIQUE constraint on the candidate and opening pair, which Airtable cannot enforce"],
          ["Valid status values only", "ENUM types for status, stage and similar fields, instead of single selects that typecast can quietly extend"],
          ["Every opening has a client", "a NOT NULL foreign key, instead of a link field that can be left empty"],
          ["One listing per source ID", "a UNIQUE constraint on the Remotive job ID, instead of relying on the workflow's matching logic"],
          ["Tags, salary and warnings", "tags become a real array, salary becomes minimum, maximum, currency and period, and the warning flags become triggers that fire on write"]
        ] },
        { type: "text", paragraphs: [
          "Airtable is the right choice for proving the idea, because it is visual and easy for non technical staff to edit. It becomes the wrong choice once data integrity matters more than editing convenience, which in a staffing agency is roughly when the first invoice goes out wrong."
        ] },

        { type: "text", heading: "Documentation for the next person", level: 2, paragraphs: [
          "The project comes with documentation written for a teammate who did not build it. It covers the schema and relationships, the reasoning behind the design, how the workflow runs, setup steps in a safe testing order, and a short list of rules that protect the data."
        ], list: [
          ["Never rename or retype the Remotive Job ID", "deduplication matches on that field by name, so changing it would create a full set of duplicates on every run"],
          ["Never map the team's fields", "Review Status, Related Client and Converted Opening are left out of the mapping on purpose"],
          ["Promote listings through the link", "use the Converted Opening link instead of retyping a listing, so the chain back to the source survives"],
          ["Fix the data, not the flag", "a warning flag reports a contradiction in the data, so the data is what needs correcting"],
          ["Edit a placement, do not add a second one", "a second record trips the duplicate flag and double counts revenue"]
        ] },

        { type: "text", heading: "Known limitations and next steps", level: 2, paragraphs: [
          "I documented the weak points openly, with the fixes ordered by return on effort."
        ], list: [
          ["Alerts only for outages", "only an unreachable API sends an email, and switching on n8n's error workflow setting would cover every other failure"],
          ["Crude keyword matching", "the filter is a simple match on title and category, with no synonyms, plurals or multiple keywords"],
          ["Removed listings stay", "jobs taken down at the source are never archived, and only the sync time hints at it"],
          ["Salary is free text", "so pay cannot be sorted or filtered until it is split into numbers"],
          ["Reposted jobs look new", "because the source issues a new ID, and catching them needs matching on company, title and location"]
        ] },
        { type: "text", lead: "What I would improve next:", list: [
          "Switch on the error workflow and pass real details in the outage alert",
          "Build a view that shows records where a warning flag is on",
          "Give the chat a useful reply, such as how many jobs were fetched, matched and imported",
          "Update only the rows that changed, and mark stale listings as expired",
          "Add a run log table, and more job sources through the same clean and upsert path"
        ] },

        { type: "text", heading: "What this project shows", level: 2, list: [
          ["Relational data modeling", "linked records, a join table for a many to many relationship, and clear rules for which link is the source of truth"],
          ["Airtable features that matter", "rollups, lookups and formula based warning flags that turn the data model into useful numbers"],
          ["n8n workflow design", "triggers, HTTP requests, code steps, validation, branching and separate error paths in one workflow"],
          ["API integration in practice", "working around an API that ignores its own parameters by filtering and validating on my side"],
          ["Deduplication and data quality", "upserts on a stable ID, cleaning and validation before anything is written, and protection for fields the team owns"],
          ["Documentation and judgment", "explaining the why, weighing Airtable against SQL, and being honest about limits and next steps"]
        ] },

        { type: "text", note: true, paragraphs: [
          "Note: This is a demonstration build and is not in production. It was created to show how I design, automate and document a system like this. The agency records are sample data, and the imported listings come from Remotive's public feed."
        ] }
      ],
      stack: ["Airtable", "n8n", "JavaScript", "REST API", "Gmail", "Data Modeling"],
      accent: "violet",
      links: { live: "#", code: "#" }
    },
{
      id: 11,
      title: "Airtable to WhatsApp Task Notifications with Make",
      tags: ["Automation", "Airtable", "Make", "WhatsApp", "Data Management", "API Integration", "Notifications"],
      theme: "automation",
      mark: "✆",
      thumbnail: "assets/images/Projects/WhatsApp Notifications/thumbnail.webp",
      thumbnailCompact: "assets/images/Projects/WhatsApp Notifications/thumbnail-compact.webp",
      thumbnailAlt: "Make scenario with a custom webhook, an iterator, an Airtable record search, a router and two Green API modules that send WhatsApp messages",
      role: "Automation Developer",
      summary: "An automation that turns an Airtable task into WhatsApp notifications. Ticking the Send WhatsApp Notification checkbox on a task runs an Airtable script that sends the task details to a Make webhook. Make finds each person's phone number in Airtable and sends the messages through Green API, with a detailed message to every assignee and one short confirmation to the person who created the task. This keeps task updates instant and visible where the team already communicates.",
      challenge: "Telling each person about a new task meant a separate message, which is slow and easy to forget. The first automated version also sent a duplicate notification to a teammate whose name was in both the Created By and Assignee To fields.",
      impact: "Every assignee receives one detailed task message on WhatsApp, and the creator receives one short confirmation. A creator who is also an assignee no longer gets a duplicate.",
      content: [
        { type: "text", heading: "Project overview", level: 2, paragraphs: [
          "This automation sends WhatsApp notifications from an Airtable task record. When someone ticks the Send WhatsApp Notification checkbox on a task, an Airtable script sends the task details to a Make webhook. Make works out who is connected with the task, finds their phone numbers in Airtable and sends the messages through Green API.",
          "The part that matters most is who gets which message. Every person in the Assignee To field gets their own detailed task message, and the creator gets one short confirmation that the task was sent."
        ] },
        { type: "image", src: "assets/images/Projects/WhatsApp Notifications/make-scenario.webp", alt: "Make scenario showing a custom webhook, set variable steps, an iterator, an Airtable search records module, a router and two Green API send message modules, with the message template open", caption: "The Make scenario: webhook, iterator, Airtable phone lookup, router and two Green API message modules" },

        { type: "text", heading: "The problem it solves", level: 2, paragraphs: [
          "Task details lived in Airtable, but telling each person about a new task meant sending a separate message by hand. That is slow, and it is easy to forget someone.",
          "Automating it exposed a second problem. A teammate reported receiving the same notification twice, because their name was in both the Created By field and the Assignee To field. The fix needed a clear rule about who receives what, so nobody gets both messages for the same task."
        ] },

        { type: "text", heading: "Key features", level: 2, list: [
          ["Triggered from Airtable", "ticking the Send WhatsApp Notification checkbox on a task starts the automation, and unticking and ticking it again sends the notifications again"],
          ["Runs instantly", "the scenario starts as soon as the data arrives from Airtable"],
          ["One message per assignee", "the scenario goes through the people in Assignee To one at a time, so everyone is notified individually"],
          ["Phone lookup in Airtable", "Make finds each team member's phone number in Airtable from the name sent in the webhook"],
          ["Detailed task message", "creator, title, description, project, project type, task type, assignees, responsible people, status and an Airtable link"],
          ["Creator confirmation", "a short message with the task title, the creator, the people it was sent to and an Airtable link"],
          ["Duplicate prevention", "a creator who is also an assignee receives only the confirmation"]
        ] },

        { type: "text", heading: "See it in action", level: 2, paragraphs: [
          "A recorded walkthrough of the system. It shows the two kinds of message, the fix for the duplicate notification, and tests with the creator both inside and outside the Assignee To field, including sending again by unticking and ticking the checkbox."
        ] },
        { type: "youtube", id: "nzRD3PsdC0M", caption: "Demo: a task in Airtable triggering WhatsApp notifications for the assignees and the creator" },

        { type: "text", heading: "How it works", level: 2, list: [
          ["Trigger", "a user ticks the Send WhatsApp Notification checkbox on a task record"],
          ["Webhook", "an Airtable script sends the task details to a Custom Webhook in Make"],
          ["Preparation", "set variable steps store the values used later in the scenario"],
          ["Iterator", "the scenario processes one assignee at a time"],
          ["Phone lookup", "an Airtable Search Records module finds the person and their phone number"],
          ["Router", "separates the detailed assignee message from the creator confirmation"],
          ["Delivery", "two Green API Send message modules deliver the WhatsApp messages"]
        ] },
        { type: "image", src: "assets/images/Projects/WhatsApp Notifications/airtable-task-record.webp", alt: "Airtable task record with the description, priority, status, responsible people, Assignee To dropdown open, Created By, task type and the ticked Send WhatsApp Notification checkbox", caption: "The Airtable task record used for testing: the Assignee To dropdown and the Send WhatsApp Notification checkbox that starts the run" },
        { type: "text", paragraphs: [
          "Messages go to the people in the Assignee To field. The Responsible for Task field is shown inside the detailed message for context."
        ] },

        { type: "text", heading: "Delivery rules", level: 2, paragraphs: [
          "The rule that matters is who receives which message. A person never gets both messages for the same task."
        ], list: [
          ["Creator is not an assignee", "the creator gets one short confirmation and each assignee gets one detailed message"],
          ["Creator is one of several assignees", "the creator gets only the confirmation, and the other assignees get the detailed message"],
          ["Creator is the only assignee", "the creator gets only the confirmation, with no separate detailed message"],
          ["Several assignees", "every assignee gets their own detailed message"]
        ] },
        { type: "image", src: "assets/images/Projects/WhatsApp Notifications/whatsapp-messages.webp", alt: "WhatsApp chat showing short confirmation messages with the task title, creator and recipients, and a detailed task message with description, task type, assignees, responsible people, status and an Airtable link", caption: "The two messages: a short confirmation for the creator and a detailed task message for the assignee" },

        { type: "text", heading: "Technical implementation", level: 2, list: [
          ["Airtable", "task records, the team member directory with phone numbers, and the checkbox that starts the automation"],
          ["Airtable script", "sends the task details to the Make webhook when the checkbox is ticked"],
          ["Make", "Custom Webhooks, Tools modules, an Iterator, Airtable Search Records and a Router, set to run immediately as data arrives"],
          ["Green API", "sends the WhatsApp messages, using the phone number found in Airtable with the @c.us ending Green API expects for personal chats"],
          ["Message templates", "built from the task fields, with an Airtable link so recipients can open the full record"]
        ] },

        { type: "text", heading: "What this project shows", level: 2, list: [
          ["Workflow automation in Make", "a webhook, an iterator, a lookup and a router working together in one scenario"],
          ["Connecting Airtable to WhatsApp", "using an Airtable script, a webhook and Green API to reach people where they already work"],
          ["Role based messaging", "different messages for different roles, with the creator and the assignees treated separately"],
          ["Finding and fixing a real bug", "acting on a teammate's report of a duplicate notification and changing the routing so it no longer happens"],
          ["Testing with the people who use it", "walking through each case on a recording and inviting feedback on what to change"],
          ["Documentation", "a written operating guide covering the delivery rules, the test cases and the open decisions"]
        ] },

        { type: "text", heading: "Possible next steps", level: 2, list: [
          "Compare people by their Airtable record ID instead of their name",
          "Leave out empty fields, such as Project, from the detailed message",
          "Log every delivery in Airtable so an accidental second tick does not send the same message twice",
          "Record a clear exception when an assignee has no valid phone number",
          "Retry temporary Green API failures without sending duplicates"
        ] },

        { type: "text", note: true, paragraphs: [
          "Note: This automation is in use by the team that owns it. The screenshots on this page come from a test task and a recorded demonstration."
        ] }
      ],
      stack: ["Airtable", "Make", "Green API", "WhatsApp", "JavaScript"],
      accent: "violet",
      links: { live: "#", code: "#" }
    },
{
      id: 12,
      title: "Graphic and Art Design | Vector and Vexel Portraits",
      tags: ["Graphics and Designs", "Graphic Design", "Illustration", "Digital Art", "Adobe Photoshop"],
      theme: "content-design",
      mark: "◒",
      thumbnail: "assets/images/Projects/Vector Art Portraits/thumbnail.webp",
      thumbnailCompact: "assets/images/Projects/Vector Art Portraits/thumbnail-compact.webp",
      thumbnailAlt: "Vector portrait of a young woman with long auburn hair, surrounded by glowing lights and teal leaves in warm red tones",
      role: "Graphic Artist and Illustrator",
      summary: "A collection of lifelike, stylized portraits built from vector and vexel art in Adobe Photoshop, shown with their work in progress versions, process recordings and pencil sketches. Each piece is drawn by hand with the Pen Tool, layered shading and careful attention to light and facial detail. Most were created between 2008 and 2015, before AI image tools existed, and the collection reflects a long running focus on precision, patience and hand drawn craft.",
      challenge: "Turning a reference photo into a portrait that is both lifelike and stylized, by hand, with clean vector lines, believable lighting and accurate facial detail, in a time before AI image tools could do any of it.",
      impact: "A body of work that shows technique, patience and creative range, and the eye for color, light and composition that carries over into UI and UX design, web design, logos and other graphic work.",
      content: [
        { type: "text", heading: "Project overview", level: 2, paragraphs: [
          "Creating lifelike and stylized portraits through vector and vexel art has been one of the most fulfilling parts of my creative journey. Using Adobe Photoshop, I developed a consistent style that emphasizes clean lines, vibrant shading and attention to facial detail.",
          "This collection shows some of my favorite pieces, most of them portraits of real people, each with its own lighting, mood and technique. Every finished portrait is followed by a work in progress version, so you can see how it was built."
        ] },
        { type: "image", src: "assets/images/Projects/Vector Art Portraits/portrait-collection-overview.webp", alt: "Grid of many vector and vexel portrait artworks in different colors, poses and lighting styles", caption: "A collection of vector and vexel portraits showing different lighting, expressions and techniques" },

        { type: "text", heading: "About the work", level: 2, paragraphs: [
          "Drawing, sketching and painting, on paper and digitally, has always been a hobby of mine. Some of these portraits were made for fun and some were commissioned. Most of them were created between 2008 and 2015, long before AI image generators were available to the public, so every line, shade and highlight was built by hand.",
          "Art has never been my full time job, but it shapes how I approach design. The patience, the eye for detail and the sense of color and composition that these portraits take are the same skills I bring to other design work."
        ] },

        { type: "text", heading: "How I make them", level: 2, paragraphs: [
          "Vector and vexel art builds a portrait from many smooth shapes, layered to create light and shadow, so the result stays sharp at any size. It takes far longer than filters or presets, because every shape is placed and shaded by hand."
        ], list: [
          ["Adobe Photoshop", "the main tool for every piece in this collection"],
          ["Pen Tool", "used to draw clean vector outlines"],
          ["Layered shading", "techniques that build light, shadow and skin tone shape by shape"],
          ["Manual brushwork and masking", "for soft transitions and fine details such as hair and highlights"],
          ["Reference photos", "provided by clients or captured personally"]
        ] },
        { type: "text", lead: "Each portrait moves through the same stages:", list: [
          ["Line art", "the outline of the face, hair and clothing is traced from the reference photo"],
          ["Flat color blocking", "base colors are placed on separate shape layers"],
          ["Layered shading", "shadows, highlights and skin tones are built up in many layers"],
          ["Detailing", "the eyes, lips, hair strands and light effects are refined"]
        ] },

        { type: "text", heading: "Selected portraits", level: 2, paragraphs: [
          "Each portrait below is followed by a screenshot of the same piece while it was still in progress."
        ] },

        { type: "text", heading: "Floral Reverie", lead: "A soft, dreamy portrait framed by blossoms" },
        { type: "image", src: "assets/images/Projects/Vector Art Portraits/floral-reverie.webp", alt: "Vector portrait of a young woman with long auburn hair resting her head on her hand, surrounded by glowing lights and teal leaves in warm red tones", caption: "Warm red hues and teal florals frame a tranquil gaze, merging delicate vector lines with ethereal light" },
        { type: "image", src: "assets/images/Projects/Vector Art Portraits/floral-reverie-wip.webp", alt: "Close up of the Floral Reverie portrait in Photoshop with a work in progress label, showing layered shading around the eyes and lips", caption: "Work in progress: Floral Reverie in Photoshop, with the shading around the eyes and lips still being built" },

        { type: "text", heading: "Emerald Gaze", lead: "Serenity in Sunlit Hues" },
        { type: "image", src: "assets/images/Projects/Vector Art Portraits/emerald-gaze.webp", alt: "Close vector portrait of a young woman with green eyes and brown hair, lit by warm sunlight against a soft green background", caption: "Soft sunlit tones and cool green highlights blend through smooth vector lines, creating a luminous portrait with serene confidence" },
        { type: "image", src: "assets/images/Projects/Vector Art Portraits/emerald-gaze-wip.webp", alt: "Photoshop window showing the Emerald Gaze portrait with a work in progress label and the reference photo open beside it", caption: "Work in progress: Emerald Gaze with the reference photo open beside the artwork" },

        { type: "text", heading: "Process recording: Photoshop cartoon effect", lead: "A screen recording of the technique, made as a simple guide for beginners" },
        { type: "youtube", id: "2GKqEmWUeMs", caption: "Timelapse of the Vector Art Portrait Process" },
        { type: "text", paragraphs: [
          "This timelapse captures the process of turning a photo into stylized vector portrait art in Photoshop, moving quickly through how the piece comes together."
        ] },

        { type: "text", heading: "Verdant Reflections", lead: "Exploring Emotional Nuance Through Stylized Portraiture" },
        { type: "image", src: "assets/images/Projects/Vector Art Portraits/verdant-reflections.webp", alt: "Three vector portrait panels of a girl with long green hair and a white top, each showing a different expression", caption: "A triptych of a girl with green hair, each panel revealing a subtle shift in expression and mood" },
        { type: "image", src: "assets/images/Projects/Vector Art Portraits/verdant-reflections-wip.webp", alt: "Photoshop window showing the three Verdant Reflections panels taking shape, with a work in progress label and reference photos below", caption: "Work in progress: the three panels of Verdant Reflections taking shape beside their reference photos" },

        { type: "text", heading: "Urban Reflection", lead: "Layers of Identity in Contemporary Portraiture" },
        { type: "image", src: "assets/images/Projects/Vector Art Portraits/urban-reflection.webp", alt: "Vector profile portrait of a young man in a patterned cap and shirt, with a faded second profile and city skyline in golden tones behind him", caption: "Stylized profile of a young man in geometric patterns, blending personal style with urban landscape silhouettes" },
        { type: "image", src: "assets/images/Projects/Vector Art Portraits/urban-reflection-wip.webp", alt: "Photoshop window showing the Urban Reflection portrait with a work in progress label and a second portrait open in the same window", caption: "Work in progress: Urban Reflection, with a second portrait open in the same Photoshop window" },

        { type: "text", heading: "Introspective Gaze", lead: "Capturing Essence through Digital Portraiture" },
        { type: "image", src: "assets/images/Projects/Vector Art Portraits/introspective-gaze.webp", alt: "Tall vector portrait of a young person with tousled black hair and blue eyes, wearing a striped blue shirt, against a dark teal gradient", caption: "Intimate digital portrait of a young person with striking blue eyes and tousled black hair, wearing a striped blue shirt" },
        { type: "image", src: "assets/images/Projects/Vector Art Portraits/introspective-gaze-wip.webp", alt: "Photoshop window with a handwritten work in progress label, showing the reference photo next to the Introspective Gaze portrait taking shape", caption: "Work in progress: Introspective Gaze, comparing the reference photo with the portrait as it takes shape" },

        { type: "text", heading: "Process recording: self portrait in Photoshop", lead: "Turning a photo of myself into a cartoon effect" },
        { type: "youtube", id: "OPUHL7Ijru4", caption: "Adobe Photoshop Self Cartooning: a 15 minute screen recording of turning a self portrait into a cartoon effect in Photoshop CS5" },
        { type: "text", paragraphs: [
          "In this recording I turn a photo of myself into a cartoon effect using Adobe Photoshop CS5. It shows the full process from the reference photo to the finished stylized portrait."
        ] },

        { type: "text", heading: "Dual Perspectives", lead: "Layered Identity in Vibrant Digital Portraiture" },
        { type: "image", src: "assets/images/Projects/Vector Art Portraits/dual-perspectives.webp", alt: "Vector portrait of a young woman in a light blue shirt with a larger translucent pink portrait of her face behind her, on a pink and blue background", caption: "Stylized portrait of a young woman in a blue shirt, with a translucent pink reflection revealing multiple dimensions of self" },
        { type: "image", src: "assets/images/Projects/Vector Art Portraits/dual-perspectives-wip.webp", alt: "Photoshop window showing the Dual Perspectives figure built from shape layers on a transparent background, before the background and reflection were added", caption: "Work in progress: the figure in Dual Perspectives, built from shape layers before the background and reflection" },

        { type: "text", heading: "Azure Afternoon", lead: "A Sunny Portrait in Cool Teal Tones" },
        { type: "image", src: "assets/images/Projects/Vector Art Portraits/azure-afternoon.webp", alt: "Vector portrait of a young woman in a yellow hat with dark red hair and teal eyes, against a bright turquoise background", caption: "A young woman in a yellow hat, framed by bright turquoise light and cool teal tones" },
        { type: "image", src: "assets/images/Projects/Vector Art Portraits/azure-afternoon-wip.webp", alt: "Photoshop window showing the Azure Afternoon portrait with the shape layers panel open", caption: "Work in progress: Azure Afternoon in Photoshop, with the shape layers panel open" },

        { type: "text", heading: "Pencil sketches", level: 2, paragraphs: [
          "Alongside the digital work, I also draw on paper. These two older pencil sketches show the drawing skills that sit behind the digital portraits: proportion, shading and expression."
        ] },
        { type: "image", src: "assets/images/Projects/Vector Art Portraits/pencil-sketch-faces.webp", alt: "Pencil sketch of several overlapping faces of children and adults, shaded in graphite on paper", caption: "Pencil sketch of several faces, shaded in graphite on paper" },
        { type: "image", src: "assets/images/Projects/Vector Art Portraits/pencil-sketch-fighter.webp", alt: "Pencil sketch of a muscular fighter with spiky hair and wrapped fists, drawn in graphite on paper", caption: "Pencil sketch of a muscular fighter with spiky hair and wrapped fists, drawn on paper" },

        { type: "text", heading: "What this project shows", level: 2, list: [
          ["Technical skill", "confident use of Photoshop, including the Pen Tool, shape layers, masks and brushwork"],
          ["Creativity and range", "a wide mix of moods, colors, lighting and compositions, from soft and dreamy to bold and graphic"],
          ["Patience and attention to detail", "portraits built from hundreds of individual shapes, with every highlight placed on purpose"],
          ["Working from references", "turning client photos and personal photos into finished artwork, including commissioned pieces"],
          ["A drawing foundation", "pencil sketches on paper that show the skills behind the digital work"],
          ["Sharing the process", "work in progress screenshots and screen recordings that explain how each piece is made"],
          ["Skills that carry over", "the same eye for color, light, composition and clean shapes applies to UI and UX design, web design, logos and other graphic work, in Photoshop, Illustrator and other design tools"]
        ] },

        { type: "text", heading: "Final thoughts", level: 2, paragraphs: [
          "Each portrait tells its own story through color, light and composition. I hope the finished work and the process behind it show the care I put into every detail, and the creative range I bring to any design project."
        ] },
        { type: "image", src: "assets/images/Projects/Vector Art Portraits/portrait-collection-more.webp", alt: "More work-in-progress images from my vector and vexel portraits—rough stages, layers, and builds in progress.", caption: "More work-in-progress images from my vector and vexel portraits—rough stages, layers, and builds in progress." },

        { type: "text", note: true, paragraphs: [
          "Note: Most of these artworks were created between 2008 and 2015, before AI image tools were publicly available, and some were made on commission. Art is a hobby of mine rather than my profession, and these pieces are shown as examples of my creative and design skills."
        ] }
      ],
      stack: ["Adobe Photoshop", "Pen Tool", "Vector Shape Layers", "Layer Masks", "Brush Tools", "Digital Illustration"],
      accent: "violet",
      links: { live: "#", code: "#" }
    },
  ],

experience: [
  {
    period: "Mar 2025 to Oct 2026",
    role: "Automation Specialist and Developer",
    company: "DigiAssets, SEO and Digital Marketing Agency",
    location: "Remote · Israel",
    description: "Built and supported the systems behind the agency's SEO, marketing, and internal operations.",
    highlights: [
      {
        text: "Automated SEO content, backlink generation, and reporting workflows across the team's existing stack, removing manual steps from recurring delivery. A related work sample is SEO content automation with Airtable.",
        projectId: 8,
        linkText: "SEO content automation with Airtable"
      },
      "Built a Base44 web app that brought recurring team operations into one place and replaced spreadsheet based processes.",
      {
        text: "Designed and maintained automated video generation pipelines, shortening turnaround for repeatable marketing assets. The Google Sheets AI media tool demonstrates a similar pipeline.",
        projectId: 9,
        linkText: "Google Sheets AI media tool"
      },
      {
        text: "Built live Looker Studio dashboards with Funnel.io, combining Pipedrive and the team's ad platform data in one place so campaign performance could be tracked together. The campaign attribution dashboard shows how these sources came together.",
        projectId: 6,
        linkText: "campaign attribution dashboard"
      },
      {
        text: "Built automations across Airtable and Google Sheets to sync client data, trigger alerts, and produce recurring reports without manual input. One example is Airtable task notifications.",
        projectId: 11,
        linkText: "Airtable task notifications"
      },
      {
        text: "Prepared client sites for SEO and Generative Engine Optimization through technical audits, on page updates, schema markup, and content structured for AI generated search. For a related work sample, see the AI search visibility platform.",
        projectId: 1,
        linkText: "AI search visibility platform"
      },
      "Managed email marketing automations, edited client sites in WordPress, and provided internal technical support across every system I built."
    ]
  },
  {
    period: "May 2023 to Jul 2024",
    role: "Lead Generation and Talent Sourcing Specialist",
    company: "One Vision, European Talent Agency",
    location: "Remote",
    description: "Managed the talent pipeline for a European agency from first contact to signed contract under a commission and revenue share model.",
    highlights: [
      {
        text: "Sourced and qualified talent leads at scale across social platforms. The OneVision outreach extension is a concrete example of the sourcing work.",
        projectId: 4,
        linkText: "OneVision outreach extension"
      },
      "Managed signed talent accounts through onboarding, coordinated communications, and handed them over into agency representation."
    ]
  },
  {
    period: "Nov 2021 to May 2023",
    role: "Customer Support Specialist, Chat and Email",
    company: "CS Evolve and GetLive",
    location: "US BPO serving European eCommerce",
    description: "Kept customer service running for European eCommerce accounts served by a US business process outsourcing provider.",
    highlights: [
      "Resolved customer inquiries through live chat and email for European eCommerce clients.",
      "Maintained accurate CRM records and supported customer retention."
    ]
  },
  {
    period: "2018 to 2024",
    role: "Software Developer and Automation Consultant",
    company: "Independent freelance work",
    location: "International clients",
    description: "Worked with international clients on projects focused on making everyday operations more efficient.",
    highlights: [
      "Built and maintained a Chrome extension that automated lead generation for OneVision, a European recruitment company, and was used daily by its sourcing team.",
      {
        text: "Developed and maintained a productivity desktop app for ActiveAsia, Inc. using JavaScript and standard web technologies. One such desktop build is the AAI Scanner desktop app.",
        projectId: 2,
        linkText: "AAI Scanner desktop app"
      }
    ]
  },
  {
    period: "Jun 2016 to Nov 2021",
    role: "Affiliate Marketing Specialist",
    company: "Iqonique",
    location: "Remote",
    description: "Managed Iqonique's performance based affiliate marketing work.",
    highlights: [
      "Ran CPA campaigns across affiliate networks.",
      "Maintained campaign tracking across affiliate platforms.",
      "Applied split testing and data analysis to improve funnel performance."
    ]
  },
  {
    period: "Mar 2010 to Jun 2016",
    role: "Operations Manager",
    company: "StrikeBack iCafé",
    location: "Philippines",
    description: "Oversaw daily IT operations at a computer café while also providing design and media services to clients.",
    highlights: [
      "Repaired and assembled hardware, installed operating systems and software, and configured networks.",
      "Set up security measures and performed preventive maintenance across daily operations.",
      {
        text: "Provided design and media services directly to clients. The vector portrait collection shows a sample of that visual work.",
        projectId: 12,
        linkText: "vector portrait collection"
      }
    ]
  },
  {
    period: "2008 to 2010",
    role: "Merchandiser and Promodiser",
    company: "Preceize Enterprise Corp.",
    location: "Philippines",
    description: "Supported product promotion and stock operations across major Philippine retail chains.",
    highlights: [
      "Tracked inventory and prepared stock reports.",
      "Demonstrated products in retail stores."
    ]
  },
  {
    period: "2006 to 2008",
    role: "Records Officer and Data Encoder",
    company: "Southern Isabela General Hospital",
    location: "Philippines",
    description: "Handled information management for a hospital records office.",
    highlights: [
      "Entered and validated medical records data.",
      "Coordinated day to day work in the records office."
    ]
  }
],

  credentials: [
    {
      kind: "Education",
      title: "Diploma in Information Technology",
      issuer: "STI College",
      date: "Santiago City, Philippines",
      detail: "Diploma program in information technology."
    },
    {
      kind: "Training",
      title: "BPO Skills Course",
      issuer: "Informatics International College",
      date: "Manila, Philippines",
      detail: "Professional skills training for business-process outsourcing environments."
    }
  ],

  introductionVideo: {
    id: "VSX6pk5B7Yk",
    title: "Introduction — Arnel David",
    caption: "A brief introduction to who I am and the work I do."
  }
};
