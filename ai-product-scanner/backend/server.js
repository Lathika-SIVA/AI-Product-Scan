import express from "express";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());

// ── Analyze product ──────────────────────────────────────────────
app.post("/api/products/analyze", async (req, res) => {
  const { query, productType, ingredients } = req.body;
  if (!query) return res.status(400).json({ error: "query is required" });

  console.log("Analyzing:", query);

  const lower = query.toLowerCase();

  let type = "general";
  if (lower.includes("face") || lower.includes("cream") || lower.includes("gel")) type = "skincare";
  if (lower.includes("tablet") || lower.includes("medicine")) type = "medicine";
  if (lower.includes("drink") || lower.includes("food") || lower.includes("juice")) type = "food";
  if (lower.includes("shirt") || lower.includes("kurti") || lower.includes("dress")) type = "clothes";

  const response = {
    productName: query,
    productType: productType || type,
    ingredients: ingredients
      ? ingredients.split(",")
      : ["Water", "Natural Extracts", "Preservatives"],

    advantages: [
      "Provides basic benefits",
      "Easily available",
      "Affordable for daily use"
    ],

    disadvantages: [
      "May contain artificial additives",
      "Not suitable for sensitive users",
      "Overuse may cause mild issues"
    ],

    whoCanUse: [
      "General users",
      "People with normal conditions",
      "Adults"
    ],

    whoShouldAvoid: [
      "Allergy-prone individuals",
      "People with sensitive skin",
      "Children (without guidance)"
    ],

    healthInsights:
      "This product appears generally safe but may include mild preservatives or chemicals.",

    summary:
      `${query} is generally safe for regular use. However, users should review ingredients carefully.`,

    overallRating: ["Good", "Moderate", "Poor"][Math.floor(Math.random() * 3)]
  };

  res.json(response);
});

// ── Barcode lookup ───────────────────────────────────────────────
app.get("/api/products/lookup", async (req, res) => {
  const { barcode } = req.query;
  if (!barcode) return res.status(400).json({ error: "barcode is required" });

  const response = await fetch(
    `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`
  );
  const data = await response.json();

  if (data.status === 0 || !data.product) {
    return res.json({ found: false, barcode });
  }

  const p = data.product;
  res.json({
    found: true,
    barcode,
    productName: p.product_name || null,
    brand: p.brands || null,
    ingredients: p.ingredients_text || null,
    imageUrl: p.image_url || null,
    categories: p.categories || null,
  });
});

// ── Voice (FIXED FREE) ───────────────────────────────────────────
app.post("/api/products/voice", async (req, res) => {
  const { text, language } = req.body;

  if (!text) return res.status(400).json({ error: "text is required" });

  res.json({
    text,
    language: language || "en"
  });
});

const PORT = 3001;
app.listen(PORT, () =>
  console.log(`Backend running on http://localhost:${PORT}`)
);