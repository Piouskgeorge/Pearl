import https from "https";
import fs from "fs";
import path from "path";
import express from "express";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const distPath = path.join(__dirname, "dist");

// serve static frontend
app.use(express.static(distPath));

// SPA fallback (NO "*" anywhere)
app.use(function(req, res) {
  res.sendFile(path.join(distPath, "index.html"));
});

const ssl = {
  key: fs.readFileSync("/etc/letsencrypt/live/kripio.in/privkey.pem"),
  cert: fs.readFileSync("/etc/letsencrypt/live/kripio.in/fullchain.pem"),
};

https.createServer(ssl, app).listen(443, "0.0.0.0", function() {
  console.log("HTTPS running on 443");
});