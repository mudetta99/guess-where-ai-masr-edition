import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import * as dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  // Crucial: Support parsing JSON bodies
  app.use(express.json());

  // API endpoint for checking if a server-side Gemini API key is configured
  app.get("/api/config", (req, res) => {
    res.json({
      hasServerKey: !!process.env.GEMINI_API_KEY,
    });
  });

  // API route for generating quiz question
  app.post("/api/quiz/generate", async (req, res) => {
    const userApiKey = req.headers["x-gemini-api-key"] as string;
    const apiKey = userApiKey || process.env.GEMINI_API_KEY;

    if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
      res.status(400).json({
        error: "Missing Gemini API Key. Please provide a key on the setup screen or establish the GEMINI_API_KEY environment variable in settings."
      });
      return;
    }

    const { played, lang } = req.body;
    const isArabic = lang === "ar";

    try {
      const ai = new GoogleGenAI({
        apiKey: apiKey,
        httpOptions: {
          headers: {
            "User-Agent": "aistudio-build",
          },
        },
      });

      const playedString = Array.isArray(played) && played.length > 0 
        ? played.join(", ") 
        : "None";

      const prompt = `Generate a modern, highly engaging, and intriguing "Guess Where" geography quiz question about a well-known, historically significant, or culturally unique city/destination in the world.
      
      STRICT REQUIREMENTS:
      1. Choose a city that is NOT in this list of previously played cities (translated or original): ${playedString}.
      2. The entire response (the mysterious fact, correct_answer, and all multiple choices) MUST be written strictly in high-quality, elegant ${isArabic ? "ARABIC" : "ENGLISH"}.
      3. The "fact" field must be a mysterious, engaging, ONE-LINE description of the city highlighting its landmarks, geography, culture, history, or quirks. DO NOT mention the name of the correct city or its country directly within the fact block.
      4. The "correct_answer" must be the correct city name in ${isArabic ? "ARABIC" : "ENGLISH"}.
      5. The "choices" must contain exactly 4 options inside the array: the correct city name and 3 other plausible world cities - all strictly written in ${isArabic ? "ARABIC" : "ENGLISH"}.
      6. The options inside choices must be randomized and in a shuffled position.`;

      let response;
      let attempts = 0;
      const maxRetries = 3;
      let delay = 2000; // 2 seconds

      while (attempts <= maxRetries) {
        try {
          response = await ai.models.generateContent({
            model: "gemini-3.5-flash",
            contents: prompt,
            config: {
              responseMimeType: "application/json",
              responseSchema: {
                type: Type.OBJECT,
                properties: {
                  fact: { 
                    type: Type.STRING,
                    description: "A mysterious paragraph describing clue facts about the city without using its name."
                  },
                  correct_answer: { 
                    type: Type.STRING,
                    description: "The correct city name."
                  },
                  choices: { 
                    type: Type.ARRAY,
                    items: { type: Type.STRING },
                    description: "Exactly 4 options representing multiple-choice answers, containing the correct answer and 3 options, in randomized order."
                  }
                },
                required: ["fact", "correct_answer", "choices"]
              }
            }
          });
          break; // Successful request, exit retry loop
        } catch (error: any) {
          const is503 = error.status === 503 || error.statusCode === 503 || String(error.message).includes("503") || String(error).includes("503");
          if (is503 && attempts < maxRetries) {
            attempts++;
            console.warn(`Gemini API returned 503. Retrying attempt ${attempts}/${maxRetries} in ${delay}ms...`);
            await new Promise((resolve) => setTimeout(resolve, delay));
            delay *= 2; // Exponential backoff (2s -> 4s -> 8s)
          } else {
            throw error; // Rethrow on non-503 or if retries are exhausted
          }
        }
      }

      const responseText = response.text;
      if (!responseText) {
        throw new Error("Empty response received from Gemini.");
      }

      const parsedData = JSON.parse(responseText.trim());
      res.json(parsedData);
    } catch (error: any) {
      console.error("Gemini Generation Error:", error);
      res.status(500).json({
        error: error.message || "An unexpected error occurred while generating the quiz question."
      });
    }
  });

  // Client static assets and index route
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
