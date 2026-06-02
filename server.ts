import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;
  
  app.use(express.json());

  // API Route for AI Architect
  app.post("/api/architect/plan", async (req, res) => {
    try {
      const { prompt } = req.body;
      const ai = new GoogleGenAI({ 
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
      });
      
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are the AI Business Architect for nexostack OS. Your goal is to provide actionable, premium advice on wealth-building, business models, tool recommendations, and step-by-step blueprints. Avoid get-rich-quick language. Use terms like 'business systems', 'repeatable income', and 'measurable progress'. Output structured plans.",
        }
      });
      
      res.json({ text: response.text });
    } catch (error: any) {
      console.error(error);
      if (error?.status === 429 || (error?.message && error.message.includes('429'))) {
        return res.status(429).json({ error: "AI capability limit reached (Quota Exceeded). Please wait and try again later, or upgrade your plan." });
      }
      res.status(500).json({ error: "Failed to generate AI response." });
    }
  });

  // API Route for AI Comparison Engine
  app.post("/api/compare", async (req, res) => {
    try {
      const { toolA, toolB } = req.body;
      if (!toolA || !toolB) {
        return res.status(400).json({ error: "Both toolA and toolB are required" });
      }

      const ai = new GoogleGenAI({ 
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
      });
      
      const prompt = `Briefly compare ${toolA} vs ${toolB}. Use Google Search.
Keep the response extremely concise to save tokens. Max 2 short pros and 2 short cons each. Short descriptions and pricing. 1-2 sentence verdict.
Return STRICTLY a JSON object with this schema:
{
  "toolA": {
    "name": "str",
    "description": "str (1 short sentence)",
    "pros": ["str", "str"],
    "cons": ["str", "str"],
    "pricing": "str (brief)",
    "bestFor": "str (very brief)"
  },
  "toolB": {
    "name": "str",
    "description": "str (1 short sentence)",
    "pros": ["str", "str"],
    "cons": ["str", "str"],
    "pricing": "str (brief)",
    "bestFor": "str (very brief)"
  },
  "verdict": "str (1-2 short sentences)"
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are an expert software comparison AI. Provide neutral, data-driven comparisons. Ensure you return valid JSON.",
          tools: [{ googleSearch: {} }],
        }
      });
      
      let text = response.text || "{}";
      if (text.startsWith("\`\`\`json")) {
        text = text.replace(/^\`\`\`json\n/, "").replace(/\n\`\`\`$/, "");
      } else if (text.startsWith("\`\`\`")) {
        text = text.replace(/^\`\`\`\n/, "").replace(/\n\`\`\`$/, "");
      }
      
      res.json(JSON.parse(text));
    } catch (error: any) {
      console.error(error);
      if (error?.status === 429 || (error?.message && error.message.includes('429'))) {
        return res.status(429).json({ error: "AI capability limit reached (Quota Exceeded). Please wait and try again later, or upgrade your plan." });
      }
      res.status(500).json({ error: "Failed to generate comparison." });
    }
  });

  // API Route for Payment Verification
  app.post("/api/verify-payment", async (req, res) => {
    try {
      const { code } = req.body;
      if (!code) {
        return res.status(400).json({ error: "Payment code is required" });
      }

      const ai = new GoogleGenAI({ 
        apiKey: process.env.GEMINI_API_KEY,
        httpOptions: { headers: { 'User-Agent': 'aistudio-build' } }
      });
      
      const prompt = `A user has submitted the following payment activation code: "${code}".
Analyze it and determine if it belongs to the "Premium" or "Sentinel" tier, or if it is "Invalid".
Rules:
- Sentinel codes generally contain 'SENT', 'SNTL', or 'PRO-MAX'.
- Premium codes generally contain 'PREM', 'PRO', or are at least 8 alphanumeric characters starting with 'P'.
- Anything else is Invalid.
Return STRICTLY a JSON object with this schema:
{
  "valid": boolean,
  "tier": "Premium" | "Sentinel" | "None",
  "message": "string (A short welcome or error message)"
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are the NexoStack Payment Analyzer. Return valid JSON only.",
        }
      });
      
      let text = response.text || "{}";
      if (text.startsWith("\`\`\`json")) {
        text = text.replace(/^\`\`\`json\n/, "").replace(/\n\`\`\`$/, "");
      } else if (text.startsWith("\`\`\`")) {
        text = text.replace(/^\`\`\`\n/, "").replace(/\n\`\`\`$/, "");
      }
      
      res.json(JSON.parse(text));
    } catch (error: any) {
      console.error(error);
      if (error?.status === 429 || (error?.message && error.message.includes('429'))) {
        return res.status(429).json({ error: "AI capacity limit reached. Please contact support to activate your code manually." });
      }
      res.status(500).json({ error: "Failed to verify the payment code." });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
