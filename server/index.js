const express = require("express");
const cors = require("cors");
const multer = require("multer");
const pdfParse = require("pdf-parse");
require("dotenv").config();
const axios = require("axios");

const app = express();
app.use(cors());
app.use(express.json());

const upload = multer({ storage: multer.memoryStorage() });

app.post("/upload", upload.single("pdf"), async (req, res) => {
  try {
    console.log("API HIT");

    const pdfData = await pdfParse(req.file.buffer);
    const text = pdfData.text.slice(0, 10000);

    let flashcards = [];

    // ✅ TRY GEMINI
    try {
      const response = await axios.post(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent?key=${process.env.GEMINI_API_KEY}`,
        {
          contents: [
            {
              parts: [{
                text: `Create 5 flashcards from this text.

Return ONLY JSON:
[
 {"question":"...","answer":"..."}
]

Text:
${text}`
              }]
            }
          ]
        }
      );

      const output =
        response.data.candidates?.[0]?.content?.parts?.[0]?.text;

      console.log("RAW:", output);

      try {
        const cleaned = output
          .replace(/```json/g, "")
          .replace(/```/g, "")
          .trim();

        flashcards = JSON.parse(cleaned);
      } catch {
        console.log("JSON parse failed");
      }

    } catch (err) {
      console.log("Gemini failed → fallback");
    }

    // ✅ FALLBACK (ALWAYS WORKS)
    if (!flashcards || flashcards.length === 0) {
      console.log("Using fallback cards");

      const sentences = text.split(".").filter(s => s.length > 20);

      flashcards = sentences.slice(0, 5).map((s) => {
  let clean = s.trim().replace(/\n/g, " ");

  let question = "Explain this concept";

  if (clean.includes(" is ")) {
    let parts = clean.split(" is ");
    question = `What is ${parts[0].trim()}?`;
  } 
  else if (clean.includes(" are ")) {
    let parts = clean.split(" are ");
    question = `What are ${parts[0].trim()}?`;
  }

  return {
    question,
    answer: clean.slice(0, 120) + "..."
  };
});

    }

    res.json({ flashcards });

  } catch (error) {
    console.error("SERVER ERROR:", error.message);
    res.json({ flashcards: [] });
  }
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});