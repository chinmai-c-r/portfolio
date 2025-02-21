export const projects: {
  name: string;
  description: string;
  images: string[];
  link: string | null;
  technologies: string[];
}[] = [
  {
    name: "Drawkit Next.js ( Company Figmatic )",
    description:
      "Its 2d and 3d illustration website. Built with Next.js, TypeScript, Tailwind CSS, Supabase DB. I built authentication, home page, detail page, search functionality and then stripe payment integration for premium users.",
    images: ["/images/drawkit/home.png"],
    link: "https://drawkit.com",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase DB"],
  },
  {
    name: "React Native Ryki App ( Company Figmatic )",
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
    name: "Shopgro ( Company Shopgro )",
    description:
      "Its seo tool which increases footfall for local businesses. Built with Vue.js and Postgres DB. I worked on front end and website.",
    images: ["/images/shopgro/image.png"],
    link: "https://rk-shop.webflow.io",
    technologies: ["Vue.js", "Postgres DB", "AWS"],
  },
  {
    name: "Cooler Power ( Company Figmatic )",
    description:
      "PC customisation website. Built with Next.js, TypeScript, Shopify for backend. I built home page, product detail page, cart page, checkout page, and then integrated with shopify.",
    images: ["/images/cooler-power/image.png"],
    link: "https://coolerpower.ca",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase DB"],
  },
  {
    name: "Bolt flow ( Company Figmatic )",
    description:
      "Website cost estimator. Based on home url we used to crawl the entire website and then estimate the cost of building the website. Built with Next.js, TypeScript, Tailwind CSS, Supabase DB.",
    images: ["/images/bolt-flow/home.png", "/images/bolt-flow/estimator.png"],
    link: null,
    technologies: ["Next.js", "TypeScript", "Tailwind CSS", "Supabase DB"],
  },
  {
    name: "Chat App Web Socket Python Fast API ( Personal )",
    description:
      "Simple portfolio chat app with bot. Built in just 2 hours to explore web sockets and python fast api. I used socket.io for web sockets and python fast api for backend. I also used deep seek ai for bot.",
    images: ["/images/chat-app/image.png"],
    link: process.env.NEXT_PUBLIC_APP_URL! + "/chat-fastapi-websocket",
    technologies: ["Socket.io", "Python Fast API", "Deep Seek AI", "Next.js"],
  },
  {
    name: "Chat App Vercel Sdk SSE (Server Sent Events)",
    description:
      "Simple chat app with bot. Uses Vercel Ai sdk where streaming is enabled via SSE (Server Sent Events) which is more efficient than web socket",
    images: ["/images/chat-app/vercel-sse.png"],
    link: process.env.NEXT_PUBLIC_APP_URL! + "/chat-vercel-sdk",
    technologies: ["Socket.io", "Python Fast API", "Deep Seek AI", "Next.js"],
  },
];
