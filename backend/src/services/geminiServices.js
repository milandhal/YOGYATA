const { GoogleGenerativeAI } = require("@google/generative-ai");
const { z } = require("zod");

const env = require("../config/env");
const ApiError = require("../utils/ApiError");

const ai = new GoogleGenerativeAI(env.geminiApiKey);

const analysisValidator = z.object({
  atsScore: z.number().min(0).max(100),

  scoreBreakdown: z.object({
    keywords: z.number().min(0).max(25),
    formatting: z.number().min(0).max(25),
    impact: z.number().min(0).max(25),
    clarity: z.number().min(0).max(25),
  }),

  issues: z.array(
    z.object({
      title: z.string(),
      severity: z.enum(["low", "medium", "high"]),
      explanation: z.string(),
      fix: z.string(),
    })
  ),

  strengths: z.array(
    z.object({
      title: z.string(),
      evidence: z.string(),
    })
  ),

  bulletRewrites: z.array(
    z.object({
      section: z.string(),
      original: z.string(),
      rewritten: z.string(),
      rationale: z.string(),
    })
  ),

  keywordsPresent: z.array(z.string()).default([]),
  keywordsMissing: z.array(z.string()).default([]),
  summary: z.string(),
});

function buildPrompt(rawText, targetRole) {
  return `
You are a senior ATS recruiter and resume reviewer.

IMPORTANT:
- Return ONLY valid JSON.
- Do NOT use markdown.
- Do NOT wrap JSON in \`\`\`json blocks.
- Do NOT include any text outside the JSON.

Return EXACTLY this structure:

{
  "atsScore": 0,
  "scoreBreakdown": {
    "keywords": 0,
    "formatting": 0,
    "impact": 0,
    "clarity": 0
  },
  "issues": [
    {
      "title": "",
      "severity": "low",
      "explanation": "",
      "fix": ""
    }
  ],
  "strengths": [
    {
      "title": "",
      "evidence": ""
    }
  ],
  "bulletRewrites": [
    {
      "section": "",
      "original": "",
      "rewritten": "",
      "rationale": ""
    }
  ],
  "keywordsPresent": [],
  "keywordsMissing": [],
  "summary": ""
}

Rules:
- ATS score between 0 and 100
- Exactly 5 issues
- Exactly 5 strengths
- 5 to 10 bullet rewrites
- issues must be objects
- strengths must be objects
- bulletRewrites must be objects
- severity must be low, medium, or high

Target Role:
${targetRole || "Software Engineer"}

Resume Text:
${rawText}
`;
}

async function callGemini(prompt) {
  const model = ai.getGenerativeModel({
    model: env.geminiModel || "gemini-2.5-flash",
  });

  const result = await model.generateContent(prompt);
  const response = await result.response;

  const text = response.text();

  if (!text) {
    throw new Error("Empty response from Gemini");
  }

  return {
    text,
    usage: response.usageMetadata || {},
  };
}

async function analyzeResume({ rawText, targetRole }) {
  if (!env.geminiApiKey) {
    throw ApiError.internal(
      "GEMINI_API_KEY is not configured."
    );
  }

  console.log("Gemini Key Loaded:", !!env.geminiApiKey);
  console.log("Model:", env.geminiModel);

  const prompt = buildPrompt(rawText, targetRole);

  let lastErr;

  for (let attempt = 1; attempt <= 2; attempt++) {
    try {
      const { text, usage } = await callGemini(prompt);

      console.log("\n========== GEMINI RAW RESPONSE ==========");
      console.log(text);
      console.log("=========================================\n");

      const cleanedText = text
        .replace(/```json\s*/gi, "")
        .replace(/```/g, "")
        .trim();

      const parsed = JSON.parse(cleanedText);

      // Fix issues array if Gemini returns strings
      if (
        Array.isArray(parsed.issues) &&
        parsed.issues.length > 0 &&
        typeof parsed.issues[0] === "string"
      ) {
        parsed.issues = parsed.issues.map((item) => ({
          title: item.substring(0, 80),
          severity: "medium",
          explanation: item,
          fix: "Review and improve this issue.",
        }));
      }

      // Fix strengths array if Gemini returns strings
      if (
        Array.isArray(parsed.strengths) &&
        parsed.strengths.length > 0 &&
        typeof parsed.strengths[0] === "string"
      ) {
        parsed.strengths = parsed.strengths.map((item) => ({
          title: item.substring(0, 80),
          evidence: item,
        }));
      }

      // Fix bulletRewrites array if Gemini returns strings
if (
  Array.isArray(parsed.bulletRewrites) &&
  parsed.bulletRewrites.length > 0 &&
  typeof parsed.bulletRewrites[0] === "string"
) {
  parsed.bulletRewrites = parsed.bulletRewrites.map((item) => ({
    section: "Experience",
    original: item,
    rewritten: item,
    rationale: "ATS-friendly improvement.",
  }));
}

// Ensure scoreBreakdown exists
if (!parsed.scoreBreakdown) {
  parsed.scoreBreakdown = {
    keywords: 0,
    formatting: 0,
    impact: 0,
    clarity: 0,
  };
}

// Clamp score breakdown values to 0–25
parsed.scoreBreakdown.keywords = Math.min(
  25,
  Math.max(0, Number(parsed.scoreBreakdown.keywords) || 0)
);

parsed.scoreBreakdown.formatting = Math.min(
  25,
  Math.max(0, Number(parsed.scoreBreakdown.formatting) || 0)
);

parsed.scoreBreakdown.impact = Math.min(
  25,
  Math.max(0, Number(parsed.scoreBreakdown.impact) || 0)
);

parsed.scoreBreakdown.clarity = Math.min(
  25,
  Math.max(0, Number(parsed.scoreBreakdown.clarity) || 0)
);

      const validated = analysisValidator.parse(parsed);

      return {
        analysis: validated,
        model: env.geminiModel,
        promptTokens: usage.promptTokenCount || 0,
        responseTokens: usage.candidatesTokenCount || 0,
      };
    } catch (err) {
      console.error(`Gemini Attempt ${attempt} Failed:`, err);

      lastErr = err;

      if (attempt === 2) {
        break;
      }
    }
  }

  throw ApiError.internal(
    `Gemini analysis failed: ${
      lastErr?.message || "Unknown error"
    }`
  );
}

module.exports = {
  analyzeResume,
};