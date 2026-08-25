/**
 * Rachandeep's Projects Data
 *
 * Drives the Projects section. Each entry has no preview image by design —
 * the Projects page renders a clean text-forward card with live/GitHub links
 * instead. Add a `frame` image import per entry if you get real screenshots.
 */

export const projects = [
  {
    name: "PathWeave",
    category: "Agentic AI",
    description:
      "Autonomous career co-pilot that turns a resume and a goal into a milestone roadmap, verifies progress, and writes proof-of-work into Notion.",
    tech: ["LangGraph", "Claude API", "Gemini 2.5 Flash", "FastAPI", "Supabase", "React"],
    url: "https://path-weave.emphasisetech.in/",
    github: null,
    outcome: "🏆 2nd Prize, WiBD Bay Area AI Innovation Summit 2026",
  },
  {
    name: "SkillBloom",
    category: "Agentic AI",
    description:
      "Four-agent RAG orchestration pipeline that retrieves grounded context and synthesizes a fully personalized learning roadmap.",
    tech: ["LangGraph", "LangChain", "Gemini API", "Streamlit", "RAG"],
    url: null,
    github: "https://github.com/rachandeepkaur/SkillBloom-Hackathon",
    outcome: "Built end to end during a live hackathon",
  },
  {
    name: "Stress Detection",
    category: "ML & Research",
    description:
      "Deep learning research pipeline over 1M+ rows of physiological sensor data, detecting stress states from ECG and EDA signals.",
    tech: ["PyTorch", "scikit-learn", "pandas", "NumPy", "Tableau"],
    url: null,
    github: "https://github.com/rachandeepkaur/Data230-Project-Stress-Detection",
    outcome: "1D CNN (88.9% accuracy) vs Random Forest (84.6%)",
  },
  {
    name: "Wildfire Risk & AQI Pipeline",
    category: "Data Engineering",
    description:
      "Production Snowflake data warehouse unifying five years of wildfire risk and air quality data from multiple government APIs.",
    tech: ["Snowflake", "dbt", "Apache Airflow", "SQL", "Preset"],
    url: null,
    github: "https://github.com/rachandeepkaur/Wildfire-Risk---AQI-Prediction-Pipeline",
    outcome: "Sub-3-second queries on 5,490+ row forecast tables",
  },
  {
    name: "Joydrop",
    category: "Full Stack",
    description:
      "Permanent recognition platform — find someone by username, write what you saw, and send it. Direct recognition that becomes theirs forever.",
    tech: ["React", "Next.js", "NestJS", "PostgreSQL", "GCP Pub/Sub"],
    url: "https://app.joydrop.me/",
    github: null,
    outcome: "Load tested for 10,000+ concurrent users at sub-second p99",
  },
  {
    name: "Vehique AI",
    category: "Full Stack",
    description:
      "LLM orchestration pipeline with SQL-backed knowledge graphs that resolves entity name ambiguity for accurate product information.",
    tech: ["TypeScript", "Python", "Node.js", "LLMs", "Redis"],
    url: "https://www.vehique.ai/",
    github: null,
    outcome: "Live in production, solving real e-commerce data quality issues",
  },
];
