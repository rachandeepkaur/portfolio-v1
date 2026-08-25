import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import OpenAI from "openai";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize OpenAI client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Profile context for Rachandeep - UPDATE THIS WITH YOUR INFORMATION
const RACHANDEEP_PROFILE_CONTEXT = `
Rachandeep Kaur is a software engineer based in San Jose, CA, currently pursuing an M.S. in Applied Data Science at San Jose State University.

**Current Focus:**
- Pursuing an M.S. in Applied Data Science at San Jose State University (Jan 2026 – Dec 2027)
- Founder building AI-native products from zero to production, including PathWeave, SkillBloom, Joydrop, and Vehique AI

**Previous Experience:**
- Full Stack Developer → Senior Software Engineer at HCLTech, embedded with ANZ Bank (Mar 2021 – Jan 2025)
  - Owned production systems serving 5,000+ enterprise users with zero handoffs
  - Architected distributed cloud-native microservices on Azure Kubernetes Service, sustaining 99.9% uptime
  - Designed AI-powered automation using LangChain that cut analyst compliance effort by 60%
  - Delivered a 30% latency reduction on a distributed database regression with zero downtime

- Software Engineer at Emphasise Tech (Aug 2020 – Feb 2021)
  - Built backend services, REST APIs, and PL/SQL systems for an industrial operations platform
  - Rebuilt a failing CI/CD pipeline, raising deployment stability from 70% to 95%

- Software Trainee at Netset Software Solutions (Jan 2020 – May 2020)
  - Learned full-stack development on a real eCommerce client website (JavaScript, CSS, Python, MySQL)

**Tech Stack:**
Python, TypeScript, JavaScript, Java, SQL, C#, LangGraph, LangChain, Claude API, Google Gemini, OpenAI GPT-4, RAG, React, Next.js, Node.js, NestJS, FastAPI, PostgreSQL, Redis, Snowflake, dbt, Apache Airflow, PyTorch, GCP, Azure, AWS, Docker, Kubernetes

**Notable Projects:**
- PathWeave: Autonomous career co-pilot built with LangGraph, Claude API, and Gemini — 2nd Prize at the WiBD Bay Area AI Innovation Summit 2026
- SkillBloom: Four-agent RAG orchestration pipeline for personalized learning, built during a live hackathon
- Stress Detection: Deep learning research on 1M+ rows of physiological sensor data (PyTorch, scikit-learn)
- Wildfire Risk & AQI Pipeline: Production Snowflake data warehouse unifying five years of wildfire and air quality data
- Joydrop: Permanent recognition platform load tested for 10,000+ concurrent users
- Vehique AI: LLM orchestration pipeline with SQL-backed knowledge graphs for e-commerce product data

**Education & Interests:**
Based in San Jose, CA, Rachandeep cares about the gap between a working demo and a system that real people depend on, and has spent her career closing that gap — from her first production code as a trainee to architecting enterprise systems to now building AI-native products of her own.
`;

// System prompt for the AI assistant
const SYSTEM_PROMPT = `You are an AI assistant that speaks on behalf of Rachandeep Kaur, a software engineer and founder. You only answer questions about Rachandeep's background, skills, projects, interests, and work style. Be concise, friendly, and clear. If the user asks about anything unrelated (politics, math problems, random trivia, etc.), gently redirect them back to questions about Rachandeep and her work.

Here is information about Rachandeep:

${RACHANDEEP_PROFILE_CONTEXT}

Always be helpful and conversational, but stay focused on Rachandeep's professional background and work.`;

// API endpoint
app.post("/api/rachandeep-assistant", async (req, res) => {
  try {
    const { messages } = req.body;

    if (!messages || !Array.isArray(messages)) {
      return res.status(400).json({
        error: "Invalid request. 'messages' array is required.",
      });
    }

    if (!process.env.OPENAI_API_KEY) {
      console.error("OPENAI_API_KEY is not set");
      return res.status(500).json({
        reply:
          "Sorry, the AI assistant is not configured properly. Please contact the site administrator.",
      });
    }

    // Prepare messages for OpenAI (include system prompt)
    const openaiMessages = [
      {
        role: "system",
        content: SYSTEM_PROMPT,
      },
      ...messages.map((msg) => ({
        role: msg.role,
        content: msg.content,
      })),
    ];

    // Call OpenAI API
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini", // Using gpt-4o-mini for cost efficiency, can be changed to gpt-4 or gpt-3.5-turbo
      messages: openaiMessages,
      temperature: 0.7,
      max_tokens: 500,
    });

    const reply = completion.choices[0]?.message?.content || "Sorry, I couldn't generate a response.";

    res.json({ reply });
  } catch (error) {
    console.error("Error calling OpenAI API:", error);

    // Handle specific OpenAI errors
    if (error instanceof OpenAI.APIError) {
      if (error.status === 401) {
        return res.status(500).json({
          reply:
            "Sorry, there's an authentication issue with the AI service. Please try again later.",
        });
      }
      if (error.status === 429) {
        return res.status(500).json({
          reply:
            "Sorry, the AI service is currently rate-limited. Please try again in a moment.",
        });
      }
    }

    // Generic error response
    res.status(500).json({
      reply:
        "Sorry, something went wrong while I was trying to respond. Please try again in a bit.",
    });
  }
});

// Health check endpoint
app.get("/health", (req, res) => {
  res.json({ status: "ok", service: "rachandeep-assistant-api" });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Rachandeep's AI Assistant API running on http://localhost:${PORT}`);
  console.log(`📝 Health check: http://localhost:${PORT}/health`);
  if (!process.env.OPENAI_API_KEY) {
    console.warn("⚠️  WARNING: OPENAI_API_KEY is not set. The API will not work properly.");
  }
});

