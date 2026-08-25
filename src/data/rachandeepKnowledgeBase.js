/**
 * Rachandeep's Knowledge Base
 *
 * This file contains all the information the Portfolio Concierge knows about Rachandeep.
 * To update what the assistant can answer, add or edit entries here.
 *
 * Each entry should have:
 * - id: unique identifier
 * - category: general|skills|experience|projects|achievements|education
 * - tags: array of keywords that might appear in questions
 * - questionPatterns: array of phrases that match this entry (include third-person variations)
 * - answer: either a string (for simple paragraphs) or an object with:
 *   - type: 'paragraph' | 'bulleted'
 *   - text: intro text or paragraph content
 *   - bullets: null or array of { title, description, links: [{ label, url }] }
 *   - followUpQuestions: array of questions about Rachandeep in third person
 *
 * IMPORTANT: All followUpQuestions must be worded in third person about Rachandeep.
 * Use "What are Rachandeep's...", "How did Rachandeep...", "Which project did Rachandeep...", etc.
 * Do NOT use "do you", "can you", "will you" directed at the bot.
 */

export const rachandeepKnowledgeBase = [
  // ─────────────────────────────────────────────
  // GENERAL
  // ─────────────────────────────────────────────
  {
    id: 'about',
    category: 'general',
    tags: ['about', 'intro', 'introduction', 'who are you', 'background', 'rachandeep', 'yourself'],
    questionPatterns: [
      'tell me about yourself',
      'who is rachandeep',
      'who are you',
      'about rachandeep',
      'introduce yourself',
      'what do you do',
      'rachandeep kaur',
      'who is rachandeep kaur',
    ],
    answer: {
      type: 'paragraph',
      text: `Rachandeep Kaur is a software engineer with 4+ years of production experience, based in San Jose, CA and currently pursuing an M.S. in Applied Data Science at San Jose State University. She has grown from a Software Trainee writing her first lines of production code to a Senior Software Engineer owning enterprise systems end to end, and now a founder building AI-native products from zero to production. She cares about the gap between a working demo and a system that real people depend on, and has spent her career closing that gap.`,
      bullets: null,
      followUpQuestions: [
        "What are Rachandeep's key skills and areas of expertise?",
        "What is Rachandeep's career journey so far?",
        'What projects has Rachandeep built?',
        "What is Rachandeep's educational background?",
      ],
    },
  },

  {
    id: 'contact',
    category: 'general',
    tags: ['contact', 'email', 'github', 'linkedin', 'resume', 'reach out', 'get in touch', 'contact information', 'how to contact', 'rachandeep contact', 'rachandeep email'],
    questionPatterns: [
      'contact information',
      'contact info',
      'how to contact',
      'email address',
      'rachandeep contact',
      'rachandeep email',
      'how can i reach rachandeep',
      'rachandeep contact information',
      'get in touch with rachandeep',
      'rachandeep email address',
      'what is rachandeep email',
      'rachandeep github',
      'rachandeep linkedin',
      'rachandeep resume',
    ],
    answer: {
      type: 'paragraph',
      text: `You can reach Rachandeep at:\n\nEmail: rachandeep.kaur@sjsu.edu\nLocation: San Jose, CA`,
      bullets: null,
      links: [
        { label: 'GitHub', url: 'https://github.com/rachandeepkaur' },
        { label: 'LinkedIn', url: 'https://www.linkedin.com/in/rachandeep-kaur/' },
        { label: 'Resume', url: '/resume-rachandeepkaur.pdf' },
      ],
      followUpQuestions: [
        "What is Rachandeep's current focus?",
        'What projects has Rachandeep built?',
        "What are Rachandeep's key skills?",
      ],
    },
  },

  // ─────────────────────────────────────────────
  // SKILLS
  // ─────────────────────────────────────────────
  {
    id: 'skills',
    category: 'skills',
    tags: ['skills', 'tech stack', 'languages', 'tools', 'technologies', 'frameworks', 'what can you do', 'expertise'],
    questionPatterns: [
      'what are your key skills',
      'what technologies do you use',
      'what is your tech stack',
      'what languages do you know',
      'what frameworks do you know',
      'what are you good at',
      'your skills',
      'rachandeep skills',
      'rachandeep key skills',
      'rachandeep areas of expertise',
      'what skills does rachandeep have',
      'rachandeep tech stack',
    ],
    answer: {
      type: 'bulleted',
      text: "Rachandeep's skills span languages, agentic AI, full-stack development, data engineering, and cloud infrastructure:",
      bullets: [
        {
          title: 'Languages',
          description: 'Python, TypeScript, JavaScript, Java, SQL / PL-SQL, C#, R, Bash / Shell, and C++',
          links: [],
        },
        {
          title: 'Agentic AI',
          description: 'LangGraph, LangChain, Claude API, Google Gemini, OpenAI GPT-4, RAG, Multi-Agent Orchestration, MCP, Prompt Engineering, LLM Evaluation, Model Fine-Tuning, and Hugging Face',
          links: [],
        },
        {
          title: 'Full Stack',
          description: 'React, Next.js, Node.js, NestJS, FastAPI, GraphQL, REST APIs, PostgreSQL, Redis, Supabase, and MongoDB',
          links: [],
        },
        {
          title: 'Data Engineering',
          description: 'Snowflake, dbt, Apache Airflow, ETL / ELT pipelines, PyTorch, scikit-learn, pandas, and NumPy',
          links: [],
        },
        {
          title: 'Cloud & DevOps',
          description: 'GCP, Azure (AKS), AWS, Docker, Kubernetes, CI/CD, GitHub Actions, and Observability',
          links: [],
        },
        {
          title: 'Visualization',
          description: 'Tableau, Power BI, and Apache Superset',
          links: [],
        },
      ],
      followUpQuestions: [
        "What agentic AI experience does Rachandeep have?",
        'What data engineering skills does Rachandeep have?',
        'What projects has Rachandeep built?',
      ],
    },
  },

  {
    id: 'agentic-ai-skills',
    category: 'skills',
    tags: ['agentic', 'agentic ai', 'langgraph', 'langchain', 'llm', 'rag', 'multi-agent', 'mcp', 'prompt engineering', 'fine-tuning', 'claude', 'gemini', 'gpt'],
    questionPatterns: [
      'what agentic ai experience does rachandeep have',
      'agentic ai skills',
      'rachandeep agentic ai',
      'what llm experience does rachandeep have',
      'does rachandeep know langgraph',
      'does rachandeep know langchain',
      'rachandeep rag experience',
      'rachandeep prompt engineering',
    ],
    answer: {
      type: 'paragraph',
      text: `Rachandeep has hands-on experience building agentic AI systems with LangGraph and LangChain, orchestrating multi-agent pipelines, and integrating LLM providers including the Claude API, Google Gemini, and OpenAI GPT-4. Her work spans RAG (retrieval-augmented generation) architectures, prompt engineering, LLM evaluation harnesses, and model fine-tuning with Hugging Face — most visibly in her projects PathWeave and SkillBloom, both autonomous multi-agent products she designed and shipped solo.`,
      bullets: null,
      followUpQuestions: [
        'What is the PathWeave project?',
        'What is the SkillBloom project?',
        "What are Rachandeep's key skills?",
      ],
    },
  },

  {
    id: 'data-engineering-skills',
    category: 'skills',
    tags: ['data engineering', 'snowflake', 'dbt', 'airflow', 'etl', 'elt', 'pytorch', 'scikit-learn', 'pandas', 'numpy'],
    questionPatterns: [
      'what data engineering skills does rachandeep have',
      'data engineering skills',
      'rachandeep data engineering',
      'does rachandeep know snowflake',
      'does rachandeep know airflow',
      'rachandeep etl experience',
      'rachandeep machine learning skills',
    ],
    answer: {
      type: 'paragraph',
      text: `Rachandeep's data engineering toolkit includes Snowflake, dbt, and Apache Airflow for building and orchestrating ETL/ELT pipelines, along with PyTorch, scikit-learn, pandas, and NumPy for applied machine learning work. She's applied these skills end to end — from ingesting raw data through governed transformation layers to benchmarked ML models — in projects like the Wildfire Risk & AQI Pipeline and her Stress Detection research.`,
      bullets: null,
      followUpQuestions: [
        'What is the Wildfire Risk & AQI Pipeline project?',
        'What is the Stress Detection project?',
        "What are Rachandeep's key skills?",
      ],
    },
  },

  // ─────────────────────────────────────────────
  // EXPERIENCE
  // ─────────────────────────────────────────────
  {
    id: 'experience-general',
    category: 'experience',
    tags: ['experience', 'work', 'jobs', 'career', 'work history', 'employment', 'career journey'],
    questionPatterns: [
      'work experience',
      'past jobs',
      'where have you worked',
      'your experience',
      'career',
      'rachandeep work experience',
      'rachandeep past jobs',
      'where has rachandeep worked',
      'rachandeep career',
      "what is rachandeep's career journey",
    ],
    answer: {
      type: 'paragraph',
      text: `Rachandeep's career has moved through three stages of growth: Software Trainee at Netset Software Solutions (foundation), Software Engineer at Emphasise Tech (ownership), and Full Stack Developer → Senior Software Engineer at HCLTech, embedded with ANZ Bank (scale and architecture). Across roughly four years she went from writing her first production code to architecting distributed, cloud-native systems serving thousands of enterprise users — and is now building AI-native products as a founder while pursuing her M.S. at San Jose State University.`,
      bullets: null,
      followUpQuestions: [
        "What did Rachandeep do at Netset Software Solutions?",
        "What did Rachandeep do at Emphasise Tech?",
        "What did Rachandeep do at HCLTech and ANZ Bank?",
        "What are Rachandeep's key skills?",
      ],
    },
  },

  {
    id: 'companies-list',
    category: 'experience',
    tags: ['companies', 'company', 'list companies', 'worked for', 'employers', 'where worked'],
    questionPatterns: [
      'what other companies',
      'list the companies',
      'what companies',
      'which companies',
      'companies rachandeep worked for',
      'rachandeep companies',
      'list companies',
      'all companies',
      'what companies has rachandeep worked for',
      'which companies has rachandeep worked for',
      'rachandeep worked for',
      'companies rachandeep has worked for',
    ],
    answer: {
      type: 'bulleted',
      text: 'Rachandeep has worked at the following companies:',
      bullets: [
        {
          title: 'Netset Software Solutions',
          description: 'Software Trainee (Jan 2020 – May 2020) — Foundation stage',
          links: [],
        },
        {
          title: 'Emphasise Tech',
          description: 'Software Engineer (Aug 2020 – Feb 2021) — Ownership stage',
          links: [],
        },
        {
          title: 'HCLTech, client ANZ Bank',
          description: 'Full Stack Developer → Senior Software Engineer (Mar 2021 – Jan 2025) — Scale → Architecture stage',
          links: [],
        },
      ],
      followUpQuestions: [
        "What did Rachandeep do at Netset Software Solutions?",
        "What did Rachandeep do at Emphasise Tech?",
        "What did Rachandeep do at HCLTech and ANZ Bank?",
      ],
    },
  },

  {
    id: 'netset',
    category: 'experience',
    tags: ['netset', 'trainee', 'software trainee', 'foundation', 'ecommerce', 'first job'],
    questionPatterns: [
      'netset software solutions',
      'software trainee',
      'tell me about netset',
      'rachandeep netset',
      "rachandeep's first job",
      'rachandeep first role',
    ],
    answer: {
      type: 'paragraph',
      text: `Rachandeep's first professional engineering role was as a Software Trainee at Netset Software Solutions (Jan 2020 – May 2020). She learned full-stack development hands-on by working on a real eCommerce client website — writing frontend code in JavaScript and CSS and contributing to backend logic in Python with MySQL. This is where she first understood that code only matters once it ships and someone uses it.`,
      bullets: null,
      followUpQuestions: [
        "What did Rachandeep do at Emphasise Tech?",
        "What are Rachandeep's key skills?",
        'What other companies has Rachandeep worked for?',
      ],
    },
  },

  {
    id: 'emphasise',
    category: 'experience',
    tags: ['emphasise', 'emphasise tech', 'ownership', 'ci/cd', 'pipeline', 'plsql'],
    questionPatterns: [
      'emphasise tech',
      'tell me about emphasise',
      'rachandeep emphasise',
      'rachandeep ci/cd',
      'what did rachandeep do at emphasise tech',
    ],
    answer: {
      type: 'paragraph',
      text: `At Emphasise Tech (Aug 2020 – Feb 2021), Rachandeep took on more end-to-end responsibility as a Software Engineer, building backend services, REST APIs, and database systems — including PL/SQL work for an industrial operations platform. She inherited a release pipeline that was failing 30% of deploys, diagnosed the root causes herself, and rebuilt the CI/CD process, raising deployment stability to 95% within a single quarter. This is where she learned that fixing the unglamorous, invisible problems is often the highest-leverage work an engineer can do.`,
      bullets: null,
      followUpQuestions: [
        "What did Rachandeep do at HCLTech and ANZ Bank?",
        "What are Rachandeep's key skills?",
        'What other companies has Rachandeep worked for?',
      ],
    },
  },

  {
    id: 'hcltech-anz',
    category: 'experience',
    tags: ['hcltech', 'anz', 'anz bank', 'senior software engineer', 'full stack developer', 'azure', 'kubernetes', 'aks', 'microservices', 'langchain'],
    questionPatterns: [
      'hcltech',
      'anz bank',
      'tell me about hcltech',
      'tell me about anz bank',
      'rachandeep hcltech',
      'rachandeep anz',
      'senior software engineer role',
      'what did rachandeep do at hcltech',
      "what is rachandeep's current role",
      "rachandeep's most senior role",
    ],
    answer: {
      type: 'paragraph',
      text: `Rachandeep spent nearly four years (Mar 2021 – Jan 2025) at HCLTech, embedded directly with ANZ Bank — one of the largest financial institutions in the Asia-Pacific region. She started as a Full Stack Developer designing React, TypeScript, and C#/.NET components, then was promoted to Senior Software Engineer, taking on full lifecycle ownership of production systems serving 5,000+ enterprise users with zero handoffs. She architected distributed cloud-native microservices on Azure Kubernetes Service, sustained 99.9% uptime across four years, designed AI-powered automation using LangChain that cut analyst compliance effort by 60%, and delivered a 30% latency reduction on a distributed database regression with zero downtime.`,
      bullets: null,
      followUpQuestions: [
        "What are Rachandeep's key skills?",
        'What projects has Rachandeep built since then?',
        "What is Rachandeep's educational background?",
      ],
    },
  },

  // ─────────────────────────────────────────────
  // PROJECTS
  // ─────────────────────────────────────────────
  {
    id: 'projects-general',
    category: 'projects',
    tags: ['projects', 'portfolio', 'github', 'what have you built', 'what projects'],
    questionPatterns: [
      'what projects',
      'what have you built',
      'your projects',
      'notable projects',
      'show me projects',
      'rachandeep projects',
      'rachandeep notable projects',
      'rachandeep portfolio projects',
      'what are rachandeep projects',
    ],
    answer: {
      type: 'bulleted',
      text: "Here are some of Rachandeep's notable projects:",
      bullets: [
        {
          title: 'PathWeave — Autonomous Career Co-Pilot',
          description: 'A LangGraph-powered agent that turns a resume and a goal into a milestone roadmap, verifies progress, and writes proof-of-work into Notion. 2nd Prize at the WiBD Bay Area AI Innovation Summit 2026.',
          links: [{ label: 'Visit site', url: 'https://path-weave.emphasisetech.in/' }],
        },
        {
          title: 'SkillBloom — Four-Agent RAG Learning System',
          description: 'A four-agent orchestration pipeline that builds fully personalized learning roadmaps, built end to end during a live hackathon.',
          links: [{ label: 'GitHub repo', url: 'https://github.com/rachandeepkaur/SkillBloom-Hackathon' }],
        },
        {
          title: 'Stress Detection — Deep Learning on Sensor Data',
          description: 'Detects stress states from ECG and electrodermal activity signals across 1M+ rows of real-world physiological data, comparing a 1D CNN to a Random Forest.',
          links: [{ label: 'GitHub repo', url: 'https://github.com/rachandeepkaur/Data230-Project-Stress-Detection' }],
        },
        {
          title: 'Wildfire Risk & AQI Pipeline',
          description: 'A production Snowflake data warehouse unifying five years of wildfire risk and air quality data from multiple government and weather APIs.',
          links: [{ label: 'GitHub repo', url: 'https://github.com/rachandeepkaur/Wildfire-Risk---AQI-Prediction-Pipeline' }],
        },
        {
          title: 'Joydrop — Permanent Recognition Platform',
          description: 'A recognition platform load tested for 10,000+ concurrent users with real-time notifications, gamification, and AI-assisted message drafting.',
          links: [{ label: 'Visit site', url: 'https://app.joydrop.me/' }],
        },
        {
          title: 'Vehique AI — LLM-Powered Product Knowledge Platform',
          description: 'An LLM orchestration pipeline with SQL-backed knowledge graphs that resolves entity name ambiguity for accurate, structured product information.',
          links: [{ label: 'Visit site', url: 'https://www.vehique.ai/' }],
        },
      ],
      followUpQuestions: [
        'What is the PathWeave project?',
        'What is the SkillBloom project?',
        'What is the Wildfire Risk & AQI Pipeline project?',
        'Which project has been most challenging for Rachandeep so far?',
      ],
    },
  },

  {
    id: 'pathweave',
    category: 'projects',
    tags: ['pathweave', 'career co-pilot', 'langgraph', 'notion', 'agentic', 'wibd'],
    questionPatterns: [
      'pathweave',
      'what is pathweave',
      'rachandeep pathweave',
      'tell me about pathweave',
      'how did rachandeep build pathweave',
      'career co-pilot project',
    ],
    answer: {
      type: 'paragraph',
      text: `PathWeave is an autonomous career co-pilot Rachandeep founded and built solo. It turns a resume and a goal into a structured milestone roadmap, verifies a user's progress autonomously, and writes proof-of-work directly into the user's Notion workspace via the Notion REST API — as a side effect of simply doing the work. Under the hood, she designed a LangGraph state-machine architecture managing multi-step planning, tool routing, and memory lifecycle across agent runs; built LLM evaluation harnesses with automated quality scoring and re-training triggers; and fine-tuned models on domain-specific data with Hugging Face, served via a low-latency FastAPI inference endpoint. The project won 2nd Prize at the WiBD Bay Area AI Innovation Summit 2026, presented to 100+ industry AI and data science leaders.`,
      bullets: null,
      links: [
        { label: 'Visit site', url: 'https://path-weave.emphasisetech.in/' },
      ],
      followUpQuestions: [
        'What is the SkillBloom project?',
        "What agentic AI experience does Rachandeep have?",
        'What awards has Rachandeep won?',
      ],
    },
  },

  {
    id: 'skillbloom',
    category: 'projects',
    tags: ['skillbloom', 'rag', 'hackathon', 'four-agent', 'learning', 'gemini'],
    questionPatterns: [
      'skillbloom',
      'what is skillbloom',
      'rachandeep skillbloom',
      'tell me about skillbloom',
      'how did rachandeep build skillbloom',
    ],
    answer: {
      type: 'paragraph',
      text: `SkillBloom is a four-agent RAG system for personalized learning that Rachandeep founded and built solo. It uses a four-agent orchestration pipeline — Gap Analysis, Topic Planning, Topic Detail, and Plan Combiner — that retrieves grounded context via vector embeddings and synthesizes a fully personalized learning roadmap instead of generic advice. She architected the four-agent LangGraph pipeline with a structured hand-off protocol between agents, implemented RAG-style knowledge retrieval with context window optimization, and iterated on prompt engineering until outputs were precise and reproducible. It was built end to end during a live hackathon, demonstrating rapid prototyping ability under real-time constraints.`,
      bullets: null,
      links: [
        { label: 'GitHub repo', url: 'https://github.com/rachandeepkaur/SkillBloom-Hackathon' },
      ],
      followUpQuestions: [
        'What is the PathWeave project?',
        "What agentic AI experience does Rachandeep have?",
        'What other projects has Rachandeep built?',
      ],
    },
  },

  {
    id: 'stress-detection',
    category: 'projects',
    tags: ['stress detection', 'wesad', 'cnn', 'random forest', 'physiological', 'ecg', 'ml research'],
    questionPatterns: [
      'stress detection',
      'what is the stress detection project',
      'rachandeep stress detection',
      'tell me about stress detection',
      'how did rachandeep build the stress detection project',
    ],
    answer: {
      type: 'paragraph',
      text: `Stress Detection is a complete applied ML research pipeline Rachandeep built over 1M+ rows of real-world physiological sensor data from 15 human subjects (the WESAD dataset), detecting stress states from ECG and electrodermal activity signals. She engineered 81,442 analysis windows with 22 features spanning statistical, frequency-domain, and cross-channel metrics, trained and evaluated both 1D CNN and Random Forest architectures using rigorous Leave-One-Subject-Out cross-validation, and benchmarked a 1D CNN (88.9% accuracy) against Random Forest (84.6%) — demonstrating deep learning's 4.3% edge on raw physiological signal data.`,
      bullets: null,
      links: [
        { label: 'GitHub repo', url: 'https://github.com/rachandeepkaur/Data230-Project-Stress-Detection' },
      ],
      followUpQuestions: [
        'What is the Wildfire Risk & AQI Pipeline project?',
        'What data engineering skills does Rachandeep have?',
        'What other projects has Rachandeep built?',
      ],
    },
  },

  {
    id: 'wildfire',
    category: 'projects',
    tags: ['wildfire', 'aqi', 'snowflake', 'dbt', 'airflow', 'data warehouse', 'air quality'],
    questionPatterns: [
      'wildfire risk',
      'aqi pipeline',
      'what is the wildfire risk pipeline',
      'rachandeep wildfire',
      'tell me about the wildfire project',
      'how did rachandeep build the wildfire pipeline',
    ],
    answer: {
      type: 'paragraph',
      text: `The Wildfire Risk & AQI Pipeline is a production data warehouse on Snowflake that Rachandeep built to unify five years of wildfire risk and air quality data from multiple government and weather agency systems into a single, queryable, self-serve analytics platform. She designed Airflow DAGs to ingest from three external APIs (AirNow, Open-Meteo, and NIFC ArcGIS) with automatic retry and backfill logic, authored dbt SQL transformation layers with Type-2 SCD snapshots and automated data quality contracts, and optimized SQL queries to sub-3-second response times on 5,490+ row forecast tables while delivering self-serve Preset dashboards for non-technical stakeholders.`,
      bullets: null,
      links: [
        { label: 'GitHub repo', url: 'https://github.com/rachandeepkaur/Wildfire-Risk---AQI-Prediction-Pipeline' },
      ],
      followUpQuestions: [
        'What is the Stress Detection project?',
        'What data engineering skills does Rachandeep have?',
        'What other projects has Rachandeep built?',
      ],
    },
  },

  {
    id: 'joydrop',
    category: 'projects',
    tags: ['joydrop', 'recognition', 'notifications', 'gamification', 'load testing', 'next.js', 'nestjs'],
    questionPatterns: [
      'joydrop',
      'what is joydrop',
      'rachandeep joydrop',
      'tell me about joydrop',
      'how did rachandeep build joydrop',
    ],
    answer: {
      type: 'paragraph',
      text: `Joydrop is a permanent recognition platform Rachandeep founded and built solo: find someone by username, write what you saw, and send it — permanent, direct recognition that becomes theirs forever instead of being buried in a feed or lost in a chat thread. She implemented real-time push notification delivery using GCP Pub/Sub event-driven architecture, designed gamification systems including points, 15 collectible badges, and community creation features, and integrated AI-assisted message drafting using an LLM API to help users find the words when they're not coming. The platform was load tested for 10,000+ concurrent users at sub-second p99 response times ahead of a major live music festival launch.`,
      bullets: null,
      links: [
        { label: 'Visit site', url: 'https://app.joydrop.me/' },
      ],
      followUpQuestions: [
        'What is the Vehique AI project?',
        "What full-stack technologies does Rachandeep know?",
        'What other projects has Rachandeep built?',
      ],
    },
  },

  {
    id: 'vehique',
    category: 'projects',
    tags: ['vehique', 'vehique ai', 'knowledge graph', 'entity resolution', 'llm orchestration'],
    questionPatterns: [
      'vehique',
      'vehique ai',
      'what is vehique',
      'rachandeep vehique',
      'tell me about vehique',
      'how did rachandeep build vehique',
    ],
    answer: {
      type: 'paragraph',
      text: `Vehique AI is an LLM-powered product knowledge platform Rachandeep founded and built solo. It combines an LLM orchestration pipeline with SQL-backed knowledge graphs to resolve entity name ambiguity at query time — the same product referenced differently across data sources — delivering accurate, structured product information. She designed the full data model and knowledge graph architecture for entity resolution, built the LLM orchestration pipeline and REST API layer connecting natural language queries to structured product data, and shipped it to live production, solving a real and recurring data quality problem in e-commerce catalogs.`,
      bullets: null,
      links: [
        { label: 'Visit site', url: 'https://www.vehique.ai/' },
      ],
      followUpQuestions: [
        'What is the Joydrop project?',
        "What agentic AI experience does Rachandeep have?",
        'What other projects has Rachandeep built?',
      ],
    },
  },

  {
    id: 'challenging-project',
    category: 'projects',
    tags: ['challenging', 'difficult', 'hard', 'most challenging', 'challenge'],
    questionPatterns: [
      'which project has been most challenging',
      'most challenging project',
      'what was the most challenging project',
      'rachandeep most challenging project',
      'which project was most challenging for rachandeep',
      'challenging project rachandeep',
    ],
    answer: {
      type: 'paragraph',
      text: `PathWeave has been one of the most technically challenging projects for Rachandeep. Designing a LangGraph state-machine to manage multi-step planning, tool routing, and memory lifecycle across autonomous agent runs — while also fine-tuning models, building LLM evaluation harnesses, and integrating live with the Notion API — pushed her across the full stack of agentic AI engineering at once. Joydrop is a close second: architecting an event-driven notification system on GCP Pub/Sub and load testing it to hold 10,000+ concurrent users at sub-second p99 latency ahead of a hard launch deadline was a real systems-engineering test.`,
      bullets: null,
      followUpQuestions: [
        'What is the PathWeave project?',
        'What is the Joydrop project?',
        "What agentic AI experience does Rachandeep have?",
      ],
    },
  },

  // ─────────────────────────────────────────────
  // ACHIEVEMENTS
  // ─────────────────────────────────────────────
  {
    id: 'achievements-general',
    category: 'achievements',
    tags: ['awards', 'achievements', 'recognition', 'honors', 'accolades', 'hackathon', 'conference', 'volunteer'],
    questionPatterns: [
      'what awards has rachandeep received',
      'rachandeep awards',
      'rachandeep achievements',
      'rachandeep accolades',
      'rachandeep recognition',
      'rachandeep honors',
      'what has rachandeep achieved',
    ],
    answer: {
      type: 'bulleted',
      text: "Rachandeep's recent awards, conferences, and community involvement include:",
      bullets: [
        {
          title: '2nd Prize — WiBD Bay Area AI Innovation Summit 2026',
          description: "Recognized for innovation in agentic AI system design with PathWeave, presented to 100+ industry AI and data science leaders at the summit's 10th anniversary event.",
          links: [],
        },
        {
          title: 'Databricks Data + AI Summit 2026',
          description: 'Attended on-site sessions on Delta Lake, Mosaic AI, Unity Catalog, and LLM fine-tuning at Moscone Center, SF (June 16–18, 2026), applying the learnings directly to production ML pipeline design.',
          links: [],
        },
        {
          title: "Volunteer — AI Engineer World's Fair",
          description: 'Served as a front-line point of contact for attendees, speakers, and organizers at one of the largest AI engineering conferences on the West Coast (May 2025, San Francisco).',
          links: [],
        },
        {
          title: 'Agents You Love Hackathon',
          description: 'Built Loop — a gamified adaptive study buddy with a skill-tree UI and a HydraDB persistent memory layer — within an 8-hour in-person hackathon window in San Francisco (2026).',
          links: [],
        },
      ],
      followUpQuestions: [
        'What is the PathWeave project?',
        "What is Rachandeep's educational background?",
        'What projects has Rachandeep built?',
      ],
    },
  },

  {
    id: 'wibd-award',
    category: 'achievements',
    tags: ['wibd', 'bay area ai', 'innovation summit', '2nd prize', 'award'],
    questionPatterns: [
      'wibd',
      'wibd award',
      'bay area ai innovation summit',
      'rachandeep wibd',
      'what did rachandeep win',
      "rachandeep's 2nd prize",
    ],
    answer: {
      type: 'paragraph',
      text: `Rachandeep won 2nd Prize at the WiBD Bay Area AI Innovation Summit 2026 for PathWeave, her autonomous career co-pilot. She was recognized for innovation in agentic AI system design and presented her architecture and results to 100+ industry AI and data science leaders at the summit's 10th anniversary event.`,
      bullets: null,
      followUpQuestions: [
        'What is the PathWeave project?',
        'What other awards or events has Rachandeep attended?',
      ],
    },
  },

  // ─────────────────────────────────────────────
  // EDUCATION
  // ─────────────────────────────────────────────
  {
    id: 'education',
    category: 'education',
    tags: ['education', 'degree', 'university', 'college', 'school', 'masters', 'ms', 'btech', 'sjsu', 'san jose state'],
    questionPatterns: [
      "what is rachandeep's educational background",
      'education',
      'degree',
      'university',
      'rachandeep education',
      'rachandeep degree',
      'rachandeep masters',
      'where did rachandeep study',
      'rachandeep sjsu',
    ],
    answer: {
      type: 'bulleted',
      text: "Rachandeep's educational background:",
      bullets: [
        {
          title: 'M.S., Applied Data Science — San Jose State University',
          description: 'Jan 2026 – Dec 2027. Coursework: Machine Learning, Data Warehouse, Data Visualisation, Advanced Mathematical Methods.',
          links: [],
        },
        {
          title: 'B.Tech., Computer Science — Punjab Technical University',
          description: 'Jul 2016 – Apr 2020.',
          links: [],
        },
      ],
      followUpQuestions: [
        "What is Rachandeep's current focus?",
        "What are Rachandeep's key skills?",
        'What projects has Rachandeep built?',
      ],
    },
  },
];
