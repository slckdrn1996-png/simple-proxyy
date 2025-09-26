const express = require("express");
const fetch = require("node-fetch");
const app = express();

// Basit proxy endpoint
app.get("/scrape", async (req, res) => {
  const target = req.query.url;
  if (!target) {
    return res.status(400).send("url parametresi eksik");
  }

  try {
    const resp = await fetch(target, {
      headers: {
        "User-Agent":
          "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120 Safari/537.36",
        "Accept-Language": "tr-TR,tr;q=0.9,en-US;q=0.8,en;q=0.7"
      }
    });
    const text = await resp.text();
    res.set("Content-Type", "text/html; charset=utf-8");
    res.send(text);
  } catch (err) {
    console.error("Proxy hatası:", err);
    res.status(500).send("Proxy hatası");
  }
});

// Sağlık kontrol
app.get("/", (req, res) => res.send("Proxy çalışıyor ✅"));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Proxy ${PORT} portunda çalışıyor`));
