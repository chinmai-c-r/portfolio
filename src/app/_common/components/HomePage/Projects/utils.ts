export type ProjectPreview =
  | "autodesk-marketplace"
  | "pluralsight-analytics"
  | "aglint-recruiting"
  | "drawkit-marketplace"
  | "ryki-crypto"
  | "shopgro-seo"
  | "coolerpower-builder";

export type Project = {
  name: string;
  description: string;
  summary: string;
  kind: string;
  note: string;
  images: string[];
  preview?: ProjectPreview;
  /** Host + path shown in the work-section browser chrome (no scheme). */
  previewUrl: string;
  /** Embed the real site (scaled iframe) instead of an image/mock preview. */
  liveUrl?: string;
  link: string | null;
  technologies: string[];
};

export const projects: Project[] = [
  {
    name: "Design & Make Marketplace",
    kind: "Autodesk · plugin & app store",
    summary:
      "Ecommerce marketplace for desktop plugins, web apps, and MCP servers—publisher listing wizard, monetization, and publisher analytics on NestJS and Next.js.",
    description:
      "Full-stack work on Autodesk's Design and Make Marketplace: a store where publishers sell plugins and integrations for Revit, Fusion, Navisworks, and more. Built a config-driven listing wizard for web, cloud, and MCP submissions, publisher dashboards, and analytics with Redis-backed APIs.",
    note: "Plugins + MCP",
    images: ["/images/projects/autodesk-marketplace.svg"],
    preview: "autodesk-marketplace",
    previewUrl: "marketplace.autodesk.com/search?q=revit",
    link: "https://marketplace.autodesk.com/",
    technologies: ["Next.js", "NestJS", "AWS", "Redis", "Publisher UX"],
  },
  {
    name: "Pluralsight Platform Analytics",
    kind: "B2B learning analytics",
    summary:
      "Customer-facing analytics for skill growth, course progress, and team usage—React Query–powered UI over billions of learning events.",
    description:
      "Software engineer on the Platform Analytics team: optimized analytics UI with React Query, improved caching and network efficiency, and hardened quality with 90%+ Jest coverage. Backend work included Kafka/SQS batching for 5B+ video session records and API migrations for consistent learner identity.",
    note: "5B+ events",
    images: ["/images/projects/pluralsight-analytics.svg"],
    preview: "pluralsight-analytics",
    previewUrl: "app.pluralsight.com/analytics/teams",
    link: "https://www.pluralsight.com/",
    technologies: ["React", "React Query", "TypeScript", "Kafka", "Analytics UI"],
  },
  {
    name: "Aglint HQ",
    kind: "AI recruiting & outplacement",
    summary:
      "Founding-engineering on an AI career platform: ATS integrations, vector search over 1M+ profiles, multi-agent scheduling, and a Next.js product surface.",
    description:
      "Built the Aglint recruiting platform—resume and interview tooling for candidates plus employer workflows. Delivered Greenhouse/Lever/Ashby integrations, sub-2ms vector search, multi-tenant Supabase with RLS, and LangChain agents that cut manual scheduling work for recruiting teams.",
    note: "Multi-agent ATS",
    images: ["/images/projects/aglint.svg"],
    preview: "aglint-recruiting",
    previewUrl: "hq.aglint.ai/recruiting/pipeline",
    link: null,
    technologies: ["Next.js", "FastAPI", "LangChain", "Supabase", "Vector Search"],
  },
  {
    name: "Drawkit Next.js",
    kind: "2D & 3D illustration marketplace",
    summary:
      "Auth, browse, search, premium checkout, and Stripe subscriptions on Next.js, TypeScript, Tailwind, and Supabase.",
    description:
      "Its 2d and 3d illustration website. Built with Next.js, TypeScript, Tailwind CSS, Supabase DB. I built authentication, home page, detail page, search functionality and then stripe payment integration for premium users.",
    note: "Stripe + auth",
    images: ["/images/projects/drawkit.svg"],
    preview: "drawkit-marketplace",
    previewUrl: "drawkit.com/illustrations/3d",
    link: "https://drawkit.com",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase DB"],
  },
  {
    name: "React Native Ryki App",
    kind: "Crypto portfolio tracking",
    summary:
      "React Native app plus Next.js admin: onboarding, dashboards, and investment tracking across mobile and web.",
    description:
      "Crypto currency investment tracking app . Built with React Native, TypeScript, Mongo DB. Also admin panel built with Next.js, TypeScript, Tailwind CSS, Supabase DB. I worked on front end and admin panel.",
    note: "Mobile + admin",
    images: ["/images/projects/ryki.svg"],
    preview: "ryki-crypto",
    previewUrl: "app.ryki.io/portfolio",
    link: null,
    technologies: ["React Native", "TypeScript", "Mongo DB", "Next.js", "MUI"],
  },
  {
    name: "Shopgro",
    kind: "Local SEO for storefronts",
    summary:
      "Vue.js front end and marketing site helping local businesses improve search visibility and foot traffic.",
    description:
      "Its seo tool which increases footfall for local businesses. Built with Vue.js and Postgres DB. I worked on front end and website.",
    note: "Local SEO",
    images: ["/images/projects/shopgro.svg"],
    preview: "shopgro-seo",
    previewUrl: "dashboard.shopgro.io/local-seo",
    link: null,
    technologies: ["Vue.js", "Postgres DB", "AWS"],
  },
  {
    name: "Cooler Power",
    kind: "Custom PC store · Shopify",
    summary:
      "Full commerce flow—home, PDP, cart, checkout—wired to Shopify for a Canadian PC builder.",
    description:
      "PC customisation website. Built with Next.js, TypeScript, Shopify for backend. I built home page, product detail page, cart page, checkout page, and then integrated with shopify.",
    note: "Headless Shopify",
    images: ["/images/projects/cooler-power.svg"],
    preview: "coolerpower-builder",
    previewUrl: "shop.coolerpower.ca/products/custom-pc",
    link: "https://coolerpower.ca",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase DB"],
  },
  {
    name: "Crazy Rep",
    kind: "AI fitness community · iOS & web",
    summary:
      "Personal product: recipes, AI calorie scans from photos, goal-based workouts, streaks, and community—designed, built, and shipped end to end.",
    description:
      "My personal product: an AI-powered fitness community app. Share recipes, snap a photo for instant AI calorie and protein counts, get workouts built around your goals, and stay consistent with streaks and community likes. Designed, built and shipped end to end.",
    note: "Shipped solo",
    images: ["/images/crazy-rep/hero.png"],
    previewUrl: "www.crazyrep.crchinmai.com",
    liveUrl: "https://www.crazyrep.crchinmai.com/",
    link: "https://www.crazyrep.crchinmai.com/",
    technologies: ["AI Vision", "Calorie Scanner", "Workouts", "Community"],
  },
];