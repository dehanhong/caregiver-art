const http = require("node:http");
const fs = require("node:fs");
const path = require("node:path");

const root = __dirname;
const port = process.env.PORT || 4173;
const mimeTypes = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".md": "text/markdown; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png"
};

function send(res, status, body, headers = {}) {
  res.writeHead(status, headers);
  res.end(body);
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let body = "";
    req.on("data", (chunk) => {
      body += chunk;
      if (body.length > 1_000_000) req.destroy();
    });
    req.on("end", () => resolve(body));
    req.on("error", reject);
  });
}

function elevenKey(req, body) {
  try {
    const parsed = body ? JSON.parse(body) : {};
    return process.env.ELEVENLABS_API_KEY || req.headers["x-elevenlabs-key"] || parsed.apiKey || "";
  } catch {
    return process.env.ELEVENLABS_API_KEY || req.headers["x-elevenlabs-key"] || "";
  }
}

async function proxyVoices(req, res) {
  const body = await readBody(req);
  const key = elevenKey(req, body);
  if (!key) {
    send(res, 400, JSON.stringify({ error: "Missing ElevenLabs API key." }), { "Content-Type": "application/json" });
    return;
  }

  const response = await fetch("https://api.elevenlabs.io/v1/voices", {
    headers: { "xi-api-key": key }
  });
  send(res, response.status, await response.text(), { "Content-Type": "application/json" });
}

async function proxySpeech(req, res, voiceId) {
  const rawBody = await readBody(req);
  const parsed = JSON.parse(rawBody || "{}");
  const key = elevenKey(req, rawBody);
  if (!key) {
    send(res, 400, JSON.stringify({ error: "Missing ElevenLabs API key." }), { "Content-Type": "application/json" });
    return;
  }

  const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "xi-api-key": key
    },
    body: JSON.stringify(parsed.payload)
  });

  send(res, response.status, Buffer.from(await response.arrayBuffer()), {
    "Content-Type": response.headers.get("content-type") || "audio/mpeg"
  });
}

function serveStatic(req, res) {
  const requested = req.url === "/" ? "/index.html" : decodeURIComponent(req.url.split("?")[0]);
  const filePath = path.normalize(path.join(root, requested));

  if (!filePath.startsWith(root)) {
    send(res, 403, "Forbidden");
    return;
  }

  fs.readFile(filePath, (error, data) => {
    if (error) {
      send(res, 404, "Not found");
      return;
    }

    send(res, 200, data, { "Content-Type": mimeTypes[path.extname(filePath)] || "application/octet-stream" });
  });
}

const server = http.createServer(async (req, res) => {
  try {
    if (req.url === "/api/elevenlabs/voices" && req.method === "POST") {
      await proxyVoices(req, res);
      return;
    }

    const speechMatch = req.url.match(/^\/api\/elevenlabs\/tts\/([^/?]+)/);
    if (speechMatch && req.method === "POST") {
      await proxySpeech(req, res, speechMatch[1]);
      return;
    }

    serveStatic(req, res);
  } catch (error) {
    send(res, 500, JSON.stringify({ error: error.message }), { "Content-Type": "application/json" });
  }
});

server.listen(port, () => {
  console.log(`2AM is running at http://localhost:${port}`);
});
