// Track a Product with a Target Price – Node.js example (Node 18+, ES module)
// Usage: ZALTRACK_API_KEY=your-key node create_alert.mjs

const headers = { Authorization: `Bearer ${process.env.ZALTRACK_API_KEY}`, "Content-Type": "application/json" };

const response = await fetch("https://www.zaltrack.dev/api/v1/products", {
  method: "POST",
  headers,
  body: JSON.stringify({
  "product": "https://www.zalando.fr/nike-sportswear-air-force-1-07-baskets-basses-white-ni112n022-a11.html",
  "target_price": 85
}),
});
if (!response.ok) {
  console.error(`HTTP ${response.status}: ${await response.text()}`);
  process.exit(1);
}

console.log(JSON.stringify(await response.json(), null, 2));
