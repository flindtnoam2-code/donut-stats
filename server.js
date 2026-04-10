import express from "express";
import cors from "cors";
import fetch from "node-fetch";

const app = express();
app.use(cors());

const KEY = "3c22e768bcc4441f8f5b5f750ee7d635";

/* PLAYER */
app.get("/api/player/:name", async (req, res) => {
  try {
    const r = await fetch(
      `https://api.donutsmp.net/v1/stats/${req.params.name}`,
      {
        headers: { Authorization: KEY },
      }
    );

    const text = await r.text(); // 🔥 IMPORTANT DEBUG
    console.log("RAW PLAYER RESPONSE:", text);

    const data = JSON.parse(text);

    res.json(data); // ✅ KEEP ORIGINAL STRUCTURE
  } catch (e) {
    console.log("PLAYER ERROR:", e);
    res.status(500).json({ error: true });
  }
});

/* BALTOP */
app.get("/api/baltop", async (req, res) => {
  try {
    const r = await fetch(
      `https://api.donutsmp.net/v1/leaderboards/money/1`,
      {
        headers: { Authorization: KEY },
      }
    );

    const text = await r.text();
    console.log("RAW BALTOP RESPONSE:", text);

    const data = JSON.parse(text);

    res.json(data); // ✅ KEEP ORIGINAL STRUCTURE
  } catch (e) {
    console.log("BALTOP ERROR:", e);
    res.status(500).json({ error: true });
  }
});

app.listen(process.env.PORT || 3001, () => console.log("API RUNNING"));