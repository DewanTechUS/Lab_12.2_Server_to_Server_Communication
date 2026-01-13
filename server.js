require("dotenv").config(); // Always load environment variables from the .env file (keep this at the top)

const express = require("express");
const axios = require("axios");

const app = express();
const PORT = process.env.PORT || 3001;

// Root route to check server status
app.get("/", (req, res) => {
  res.send(`
    <h1>Dewan Mahmud Lab Daily Grind API</h1>
    <p>Try <a href="/api/fun-fact">/api/fun-fact</a></p>
    <p>Try <a href="/api/fun-fact-today">/api/fun-fact-today</a></p>
  `);
});

// Endpoint to fetch a random fun fact
app.get("/api/fun-fact", async (req, res) => {
  try {
    const baseURL = process.env.BASE_URL; // Comes from the .env file (e.g., https://uselessfacts.jsph.pl)
    const endpoint = "/api/v2/facts/random"; // Endpoint path (slug) appended to the base URL
    const url = `${baseURL}${endpoint}`;

    const response = await axios.get(url, {
      headers: { Accept: "application/json" },
    });

    const factText = response.data?.text;

    if (!factText) {
      return res.status(500).json({ error: "Could not fetch fun fact" });
    }

    res.json({ fact: factText });
  } catch (error) {
    console.error("Error fetching fun fact:", error.message);
    res.status(500).json({ error: "Could not fetch fun fact" });
  }
});

// Endpoint to fetch today's fun fact
app.get("/api/fun-fact-today", async (req, res) => {
  try {
    const baseURL = process.env.BASE_URL; // Comes from the .env file (e.g., https://uselessfacts.jsph.pl)
    const endpoint = "/api/v2/facts/today"; // Endpoint path (slug) appended to the base URL
    const url = `${baseURL}${endpoint}`;

    const response = await axios.get(url, {
      headers: { Accept: "application/json" },
    });

    const factText = response.data?.text;

    if (!factText) {
      return res.status(500).json({ error: "Could not fetch today's fun fact" });
    }

    res.json({ fact: factText });
  } catch (error) {
    console.error("Error fetching today's fun fact:", error.message);
    res.status(500).json({ error: "Could not fetch today's fun fact" });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
