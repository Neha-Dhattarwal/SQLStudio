require("dotenv").config();
const express = require("express");
const cors = require("cors");
const pool = require("./db");           
const connectMongo = require("./mongo");
const Attempt = require("./models/Attempt");
const OpenAI = require("openai");       

const app = express();
app.use(express.json());
app.use(cors());

// -----------------------------
// Connect MongoDB
// -----------------------------
connectMongo();

// -----------------------------
// Setup OpenAI (correct syntax for v6.9.1)
// -----------------------------
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

// -----------------------------
// POST /execute → run SQL and store attempt
// -----------------------------
app.post("/execute", async (req, res) => {
  const { sql, user } = req.body;

  try {
    const result = await pool.query(sql);

    await Attempt.create({
      user: user || "Anonymous",
      sql,
      success: true,
    });

    res.json({
      cols: result.fields.map(f => f.name),
      rows: result.rows
    });
  } catch (err) {
    await Attempt.create({
      user: user || "Anonymous",
      sql,
      success: false,
    });

    res.status(400).json({ error: err.message });
  }
});

// -----------------------------
// POST /hint → FIXED OpenAI version
// -----------------------------
app.post("/hint", async (req, res) => {
  const { sql } = req.body;

  if (!sql) {
    return res.status(400).json({ error: "SQL query is required" });
  }

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",  // supported model
      messages: [
        { role: "system", content: "You are an SQL tutor. Give hints only, not full solutions." },
        { role: "user", content: `Give a helpful hint for this SQL query: ${sql}` }
      ]
    });

    const hint = completion.choices[0].message.content;
    res.json({ hint });

  } catch (err) {
    console.error("🔥 OpenAI ERROR:", err);

    res.status(500).json({ 
      error: "AI hint generation failed",
      details: err.message 
    });
  }
});

// -----------------------------
// Start server
// -----------------------------
const PORT = 5000;
app.listen(PORT, () => console.log(`Backend running on ${PORT}`));
