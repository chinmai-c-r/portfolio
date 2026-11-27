export type Experience = {
  company: string;
  role: string;
  logo: string | null;
  period: string;
  summary: string | null;
  points: string[];
  type: "Enterprise" | "Startup" | "Service";
};

const startups = ["Aglint Inc", "Shopgro"];
const services = ["Figmatic"];

const base: Omit<Experience, "type">[] = [
  {
    "company": "Autodesk",
    "role": "Software Development Engineer 2 (SDE 2)",
    "logo": "/images/logo/autodesk_logo.svg",
    "period": "Mar 2026 - Present",
    "summary": "Full-stack engineering on publisher-facing platforms: NestJS and Next.js on AWS, with ownership from backend APIs through reports UI.",
    "points": [
      "Designed and delivered the publisher analytics platform, including backend design, REST APIs, Redis-backed caching, shared charting libraries, CSV export, and reports UI.",
      "Developed a config-driven listing wizard that enables publishers to submit web, cloud, and MCP server products through a single scalable flow.",
      "Improved Next.js application performance by re-architecting authentication flow and removing frontend bottlenecks, increasing the Lighthouse Performance Score from 50 to 90 and reducing LCP by 50% (3.0s → 1.5s).",
      "Established load testing with BlazeMeter to establish a repeatable capacity baseline and identify performance bottlenecks."
    ]
  },
  {
    "company": "Pluralsight",
    "role": "Software Engineer",
    "logo": "/images/logo/pluralsight_logo.jpeg",
    "period": "Mar 2025 - Mar 2026",
    "summary": null,
    "points": [
      "Introduced SQS batch publishing for a Kafka-based video session topic with 5B+ records, optimizing user course-progress analytics. Additionally optimized database reads/writes and implemented index improvements, resulting in ~$10,000 in cost savings.",
      "Optimized the Analytics UI using React Query, reducing network load, improving caching efficiency, and delivering smoother, faster data experiences for end-users.",
      "Added Jest test setup to analytics React repo with 90%+ unit/integration coverage.",
      "Migrated multiple .NET APIs , NodeJS APIs and RabbitMQ listeners, improving user identity consistency and downstream analytics."
    ]
  },
  {
    "company": "Aglint Inc",
    "role": "Founding / Fullstack Engineer",
    "logo": "/images/logo/aglint_hq_logo.jpeg",
    "period": "Feb 2023 - Feb 2025",
    "summary": "Led the development and deployment of a multi-agent system to automate key recruiting workflows (proactive sourcing, screening, and scheduling) and manage multi-agent inboxes. Managed a team of 4 developers and collaborated with product and design teams to deliver solutions that improved recruiter efficiency by 30% and streamlined team communication.",
    "points": [
      "Built a modern, responsive frontend using Next.js, Tailwind CSS, and ShadCN to create an intuitive and accessible UI, enhancing user experience and engagement.",
      "Developed highly scalable API integrations for major Applicant Tracking Systems (ATS) (Greenhouse, Lever, Ashby), processing, parsing, and ranking 1,000 resumes per minute while effectively managing rate limits.",
      "Implemented vector search for over 1 million candidate profiles, achieving a search result latency of 2ms for both standard searches and type-ahead functionality.",
      "Developed a PostgreSQL (Supabase) database schema optimized for multi-tenancy, implementing fine-grained access control using ACLs and row-level security.",
      "Developed schedule recommendation APIs for interview scheduling, analyzing candidate and interviewer availability across multiple time zones. These APIs efficiently distilled hundreds of thousands of potential schedules down to the top 10 recommendations.",
      "Built AI agents using the LangChain framework and Python FastAPI that reduced manual scheduling tasks by 30% through efficient handling of dynamic user inputs, contextual queries, and automated decision-making."
    ]
  },
  {
    "company": "Figmatic",
    "role": "Full Stack Developer",
    "logo": "/images/logo/figmatic_logo.jpeg",
    "period": "Nov 2021 - Feb 2023",
    "summary": "Developed and launched multiple client projects at Figmatic, including a vector SVG illustration marketplace (Drawkit), and an online custom PC builder for gamers (Coolerpower).",
    "points": [
      "Developed key front-end components for a Crypto Application using React Native, ensuring a seamless user experience.",
      "Built and optimized illustration browsing webpages using Next.js SSR, achieving a 50% reduction in load time and improved SEO.",
      "Developed the cart, payment flow, and Stripe integration for secure and seamless online payments.",
      "Developed a custom commerce interface using Next.js for the Coolerpower Shopify backend, enabling users to customize their PC builds."
    ]
  },
  {
    "company": "Shopgro",
    "role": "Associate Software Engineer",
    "logo": "/images/logo/shopgro_logo.webp",
    "period": "Jul 2020 - Oct 2021",
    "summary": "At Shopgro, a hyperlocal marketing platform, I developed and optimized store-specific websites with a strong focus on SEO, local search, and performance. This included building product cataloging sites, optimizing load times by 20%, and creating performance monitoring dashboards.",
    "points": [
      "Developed store-specific product cataloging sites, focusing on marketing and SEO, including local search optimization, geo-targeting, and optimization for search engine crawlers to index large numbers of webpages.",
      "Optimized applications for smooth user interactions and fast load times, significantly improving performance, reduced average page load time by 20%.",
      "Built dashboards using Retool for monitoring key metrics, providing valuable insights into website performance and user behavior."
    ]
  },
  {
    "company": "Shopgro",
    "role": "Engineer Intern",
    "logo": "/images/logo/shopgro_logo.webp",
    "period": "Jan 2020 - Jun 2020",
    "summary": null,
    "points": [
      "Collaborated effectively with the development and design teams on the development of cataloging and search features, targeting both web and mobile platforms.",
      "Developed responsive and user-friendly React components and pages for product details page, contributing to their maintenance and bug fixes."
    ]
  }
];

export const experiences: Experience[] = base.map((e) => ({
  ...e,
  type: startups.includes(e.company)
    ? "Startup"
    : services.includes(e.company)
      ? "Service"
      : "Enterprise",
}));
