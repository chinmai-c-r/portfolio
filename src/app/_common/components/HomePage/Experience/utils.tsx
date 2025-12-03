export const experiences = [
  {
    company: "Pluralsight",
    role: "Software Engineer",
    logo: "/images/logo/pluralsight_logo.jpeg",
    period: "Mar 2025 - Present",
    description: (
      <div className="flex flex-col space-y-4 font-light">
        <ul className="space-y-4 relative">
          {[
            {
              content: `Introduced SQS batch publishing for a Kafka-based video session topic with 5B+ records, optimizing user course-progress analytics. Additionally optimized database reads/writes and implemented index improvements, resulting in ~$10,000 in cost savings.`,
            },
            {
              content: `Optimized the Analytics UI using React Query, reducing network load, improving caching efficiency, and delivering smoother, faster data experiences for end-users.`,
            },
            {
              content: `Added Jest test setup to analytics React repo with 90%+ unit/integration coverage.`,
            },
            {
              content: `Migrated multiple .NET APIs , NodeJS APIs and RabbitMQ listeners, improving user identity consistency and downstream analytics.`,
            },
          ].map(({ content }, index) => (
            <li key={index} className="flex items-start space-x-2 ">
              <div className="flex items-start space-x-2 relative animate-slide-in">
                <span className="w-3 h-3 mt-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full animate-spin"></span>
              </div>
              <div>{content}</div>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    company: "Aglint Inc",
    role: "Founding / Fullstack Engineer",
    logo: "/images/logo/aglint_hq_logo.jpeg",
    period: "Feb 2023 - Feb 2025",
    description: (
      <div className="flex flex-col space-y-4 font-light">
        <p>
          {`Led the development and deployment of a multi-agent system to automate key recruiting workflows (proactive sourcing, screening, and scheduling) and manage multi-agent inboxes. Managed a team of 4 developers and collaborated with product and design teams to deliver solutions that improved recruiter efficiency by 30% and streamlined team communication.`}
        </p>
        <ul className="space-y-4 relative">
          {[
            {
              content: `Built a modern, responsive frontend using Next.js, Tailwind CSS, and ShadCN to create an intuitive and accessible UI, enhancing user experience and engagement.`,
            },
            {
              content: `Developed highly scalable API integrations for major Applicant Tracking Systems (ATS) (Greenhouse, Lever, Ashby), processing, parsing, and ranking 1,000 resumes per minute while effectively managing rate limits.`,
            },
            {
              content: `Implemented vector search for over 1 million candidate profiles, achieving a search result latency of 2ms for both standard searches and type-ahead functionality.`,
            },
            {
              content: `Developed a PostgreSQL (Supabase) database schema optimized for multi-tenancy, implementing fine-grained access control using ACLs and row-level security.`,
            },
            {
              content: `Developed schedule recommendation APIs for interview scheduling, analyzing candidate and interviewer availability across multiple time zones. These APIs efficiently distilled hundreds of thousands of potential schedules down to the top 10 recommendations.`,
            },
            {
              content: `Built AI agents using the LangChain framework and Python FastAPI that reduced manual scheduling tasks by 30% through efficient handling of dynamic user inputs, contextual queries, and automated decision-making.`,
            },
          ].map(({ content }, index) => (
            <li key={index} className="flex items-start space-x-2 ">
              <div className="flex items-start space-x-2 relative animate-slide-in">
                <span className="w-3 h-3 mt-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full animate-spin"></span>
              </div>
              <div>{content}</div>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    company: "Figmatic",
    role: "Full Stack Developer",
    logo: "/images/logo/figmatic_logo.jpeg",
    period: "Nov 2021 - Feb 2023",
    description: (
      <div className="flex flex-col space-y-4 font-light">
        <p>
          {`Developed and launched multiple client projects at Figmatic, including a vector SVG illustration marketplace (Drawkit), and an online custom PC builder for gamers (Coolerpower).`}
        </p>
        <ul className="space-y-4 relative">
          {[
            {
              content: `Developed key front-end components for a Crypto Application using React Native, ensuring a seamless user experience.`,
            },
            {
              content: `Built and optimized illustration browsing webpages using Next.js SSR, achieving a 50% reduction in load time and improved SEO.`,
            },
            {
              content: `Developed the cart, payment flow, and Stripe integration for secure and seamless online payments.`,
            },
            {
              content: `Developed a custom commerce interface using Next.js for the Coolerpower Shopify backend, enabling users to customize their PC builds.`,
            },
          ].map(({ content }, index) => (
            <li key={index} className="flex items-start space-x-2 ">
              <div className="flex items-start space-x-2 relative animate-slide-in">
                <span className="w-3 h-3 mt-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full animate-spin"></span>
              </div>
              <div>{content}</div>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    company: "Shopgro",
    role: "Associate Software Engineer",
    logo: "/images/logo/shopgro_logo.webp",
    period: "Jul 2020 - Oct 2021",
    description: (
      <div className="flex flex-col space-y-4 font-light">
        <p>
          {`At Shopgro, a hyperlocal marketing platform, I developed and optimized store-specific websites with a strong focus on SEO, local search, and performance. This included building product cataloging sites, optimizing load times by 20%, and creating performance monitoring dashboards.`}
        </p>
        <ul className="space-y-4 relative">
          {[
            {
              content: `Developed store-specific product cataloging sites, focusing on marketing and SEO, including local search optimization, geo-targeting, and optimization for search engine crawlers to index large numbers of webpages. `,
            },
            {
              content: `Optimized applications for smooth user interactions and fast load times, significantly improving performance, reduced average page load time by 20%.`,
            },
            {
              content: `Built dashboards using Retool for monitoring key metrics, providing valuable insights into website performance and user behavior.`,
            },
          ].map(({ content }, index) => (
            <li key={index} className="flex items-start space-x-2 ">
              <div className="flex items-start space-x-2 relative animate-slide-in">
                <span className="w-3 h-3 mt-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full animate-spin"></span>
              </div>
              <div>{content}</div>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
  {
    company: "Shopgro",
    logo: "/images/logo/shopgro_logo.webp",
    role: "Engineer Intern",
    period: "Jan 2020 - Jun 2020",
    description: (
      <div className="flex flex-col space-y-4 font-light">
        <ul className="space-y-4 relative">
          {[
            {
              content: `Collaborated effectively with the development and design teams on the development of cataloging and search features, targeting both web and mobile platforms.`,
            },
            {
              content: `Developed responsive and user-friendly React components and pages for product details page, contributing to their maintenance and bug fixes.`,
            },
          ].map(({ content }, index) => (
            <li key={index} className="flex items-start space-x-2 ">
              <div className="flex items-start space-x-2 relative animate-slide-in">
                <span className="w-3 h-3 mt-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 rounded-full animate-spin"></span>
              </div>
              <div>{content}</div>
            </li>
          ))}
        </ul>
      </div>
    ),
  },
];
