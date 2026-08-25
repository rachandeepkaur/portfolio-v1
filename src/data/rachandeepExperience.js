/**
 * Rachandeep's Experience Data
 *
 * Drives the Experience section timeline. `logoInitial` + `logoTone` render a
 * clean initials chip instead of a logo image — swap in a real `logo` image
 * import per entry once you have company logo assets.
 */

export const experiences = [
  {
    key: "hcltech",
    company: "HCLTech (client: ANZ Bank)",
    location: "Remote",
    title: "Full Stack Developer → Senior Software Engineer",
    duration: "Mar 2021 – Jan 2025",
    bullets: [
      "Embedded directly with ANZ Bank, one of the largest financial institutions in the Asia-Pacific region.",
      "Designed and delivered React, TypeScript, and C#/.NET components, then was promoted to Senior Software Engineer.",
      "Took on full lifecycle ownership of production systems serving 5,000+ enterprise users with zero handoffs.",
      "Architected distributed cloud-native microservices on Azure Kubernetes Service, sustaining 99.9% uptime across four years.",
      "Designed AI-powered automation using LangChain that cut analyst compliance effort by 60%.",
      "Delivered a 30% latency reduction on a distributed database regression with zero downtime.",
    ],
    logoInitial: "H",
    logoTone: "bg-teal-600 dark:bg-cyan-400",
    link: null,
  },
  {
    key: "emphasise",
    company: "Emphasise Tech",
    location: "Remote",
    title: "Software Engineer",
    duration: "Aug 2020 – Feb 2021",
    bullets: [
      "Built backend services, REST APIs, and database systems, including PL/SQL work for an industrial operations platform.",
      "Inherited a release pipeline failing 30% of deploys, diagnosed the root causes, and rebuilt the CI/CD process.",
      "Raised deployment stability to 95% within a single quarter.",
      "Learned that fixing the unglamorous, invisible problems is often the highest-leverage work an engineer can do.",
    ],
    logoInitial: "E",
    logoTone: "bg-gray-700 dark:bg-gray-500",
    link: null,
  },
  {
    key: "netset",
    company: "Netset Software Solutions",
    location: "Remote",
    title: "Software Trainee",
    duration: "Jan 2020 – May 2020",
    bullets: [
      "First professional engineering role, learning full-stack development hands-on on a real eCommerce client website.",
      "Wrote frontend code in JavaScript and CSS and contributed to backend logic in Python with MySQL.",
      "Learned that code only matters once it ships and someone uses it.",
    ],
    logoInitial: "N",
    logoTone: "bg-gray-500 dark:bg-gray-600",
    link: null,
  },
];
