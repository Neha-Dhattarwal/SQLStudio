require("dotenv").config();
const express = require("express");
const cors = require("cors");
const OpenAI = require("openai");
const mongoose = require("mongoose");

const app = express();
app.use(cors());
app.use(express.json());

// ======================
// PostgreSQL Connection
// ======================
const { Pool } = require("pg");

const pool = new Pool({
  user: process.env.PG_USER,
  host: process.env.PG_HOST,
  database: process.env.PG_DATABASE,
  password: process.env.PG_PASSWORD,
  port: process.env.PORT,
});

pool.connect()
  .then(() => console.log("✅ PostgreSQL connected"))
  .catch((err) => console.error("❌ PostgreSQL error:", err));

// ======================
// MongoDB Connection
// ======================
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.log("❌ Mongo ERROR:", err));

// ======================
// OpenAI Setup
// ======================
const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// ======================
// AI Hint Route
// ======================
app.post("/api/generate-hint", async (req, res) => {
  try {
    const { question } = req.body;

    const response = await client.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        { role: "system", content: "You are an SQL tutor" },
        { role: "user", content: question }
      ],
    });

    return res.json({
      hint: response.choices[0].message.content,
    });

  } catch (error) {
    console.error("❌ OPENAI ERROR:", error);
    return res.status(500).json({ error: "AI hint generation failed" });
  }
});

// ======================
// Start Server
// ======================
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
