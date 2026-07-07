const express = require("express");
const userRoutes = require("./routes/userRoutes");

const app = express();
const PORT = process.env.PORT || 5000;

app.use(express.json());

// CORS middleware
app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', 'http://localhost:4000');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.header('Access-Control-Allow-Headers', 'Content-Type, x-locale');
  
  if (req.method === 'OPTIONS') {
    return res.sendStatus(200);
  }
  next();
});

app.use((req, res, next) => {
  const locale =
    req.query.locale ||
    req.headers["x-locale"] ||
    req.headers["accept-language"]?.split(",")[0]?.split("-")[0] ||
    "en";

  req.locale = locale;
  next();
});

app.use((req, res, next) => {
  const startTime = Date.now();
  const timestamp = new Date().toISOString();
  const method = req.method;
  const url = req.originalUrl;
  const locale = req.locale;
  const data = req.body && Object.keys(req.body).length > 0 ? req.body : null;

  console.log(`[${timestamp}] REQUEST LOG`);
  console.log(`  Method: ${method}`);
  console.log(`  URL: ${url}`);
  console.log(`  Locale: ${locale}`);
  if (data) {
    console.log(`  Data: ${JSON.stringify(data)}`);
  }

  res.on('finish', () => {
    const duration = Date.now() - startTime;
    const responseTime = new Date().toISOString();
    console.log(`[${responseTime}] RESPONSE LOG`);
    console.log(`  Duration: ${duration}ms`);
    console.log(`  Status: ${res.statusCode}`);
    console.log("---");
  });

  next();
});

app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
  res.send("REST API is running");
});

app.listen(PORT, () => {
  const timestamp = new Date().toISOString();
  console.log(`[${timestamp}] Server running on http://localhost:${PORT}`);
});
