/**
 * Rachandeep's Achievements Data
 *
 * Drives the Achievements section: an education timeline, a campus
 * leadership/involvement timeline, and an awards/events carousel.
 */

export const leadershipRoles = [
  {
    org: "San José State University",
    positions: [
      {
        title: "University Library Innovation Project Support Student Assistant",
        date: "Aug 2026 – Present",
        location: "San Jose, CA · On-site",
        bullets: [
          "Developed Python and SQL pipelines to automate library data processing, enhancing efficiency by 45%.",
          "Analyzed and visualized large datasets to generate actionable insights for technology-driven decisions.",
          "Collaborated with library staff and IT teams to streamline workflows and implement automation solutions.",
        ],
      },
      {
        // TODO: confirm exact title and dates for the ATI role
        title: "ATI",
        date: "— (dates TBD)",
        location: "San Jose, CA",
        bullets: [
          "Supporting faculty with course materials, LMS platforms, and multimedia while testing the CFETI websites to enhance teaching innovation and accessibility.",
        ],
      },
      {
        // TODO: confirm exact dates for the Peer Mentor role
        title: "Peer Mentor – iSucceed Mentorship Program",
        date: "— (dates TBD)",
        location: "San Jose, CA",
        bullets: [
          "Guide and support new international undergraduate and graduate students to ease their academic and cultural transition to SJSU and life in the U.S.",
          "Conduct regular check-ins and lead discussions with assigned mentees to foster engagement, address questions, and build community connection.",
        ],
      },
    ],
  },
];

export const achievements = [
  {
    title: "2nd Prize — WiBD Bay Area AI Innovation Summit",
    date: "2026",
    description:
      "Recognized for innovation in agentic AI system design with PathWeave, presented to 100+ industry AI and data science leaders at the summit's 10th anniversary event.",
  },
  {
    title: "Databricks Data + AI Summit",
    date: "JUN 2026",
    description:
      "Attended on-site sessions on Delta Lake, Mosaic AI, Unity Catalog, and LLM fine-tuning at Moscone Center, SF, applying the learnings directly to production ML pipeline design.",
  },
  {
    title: "Volunteer — AI Engineer World's Fair",
    date: "MAY 2025",
    description:
      "Served as a front-line point of contact for attendees, speakers, and organizers at one of the largest AI engineering conferences on the West Coast.",
  },
  {
    title: "Agents You Love Hackathon",
    date: "2026",
    description:
      "Built Loop — a gamified adaptive study buddy with a skill-tree UI and a HydraDB persistent memory layer — within an 8-hour in-person hackathon window.",
  },
];
