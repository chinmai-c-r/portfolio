export const projects: {
  name: string;
  description: string;
  images: string[];
  link: string | null;
  technologies: string[];
}[] = [
  {
    name: "Crazy Rep",
    description:
      "My personal product: an AI-powered fitness community app. Share recipes, snap a photo for instant AI calorie and protein counts, get workouts built around your goals, and stay consistent with streaks and community likes. Designed, built and shipped end to end.",
    images: ["/images/crazy-rep/hero.png"],
    link: "https://www.crchinmai.com/",
    technologies: ["AI Vision", "Calorie Scanner", "Workouts", "Community"],
  },
  {
    name: "Drawkit Next.js",
    description:
      "Its 2d and 3d illustration website. Built with Next.js, TypeScript, Tailwind CSS, Supabase DB. I built authentication, home page, detail page, search functionality and then stripe payment integration for premium users.",
    images: ["/images/drawkit/home.png"],
    link: "https://drawkit.com",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase DB"],
  },
  {
    name: "React Native Ryki App",
    description:
      "Crypto currency investment tracking app . Built with React Native, TypeScript, Mongo DB. Also admin panel built with Next.js, TypeScript, Tailwind CSS, Supabase DB. I worked on front end and admin panel.",
    images: [
      "/images/ryki/detail.png",
      "/images/ryki/onboarding.png",
      "/images/ryki/dash.png",
    ],
    link: "https://play.google.com/store/apps/details?id=com.ryki.mobile&hl=en&pli=1",
    technologies: ["React Native", "TypeScript", "Mongo DB", "Next.js", "MUI"],
  },
  {
    name: "Shopgro",
    description:
      "Its seo tool which increases footfall for local businesses. Built with Vue.js and Postgres DB. I worked on front end and website.",
    images: ["/images/shopgro/image.png"],
    link: "https://rk-shop.webflow.io/",
    technologies: ["Vue.js", "Postgres DB", "AWS"],
  },
  {
    name: "Cooler Power",
    description:
      "PC customisation website. Built with Next.js, TypeScript, Shopify for backend. I built home page, product detail page, cart page, checkout page, and then integrated with shopify.",
    images: ["/images/cooler-power/image.png"],
    link: "https://coolerpower.ca",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase DB"],
  },
];
