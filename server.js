import express from 'express';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';
const HTML_FILE = path.join(__dirname, 'index.html');
const VIDEO_FILE = path.join(__dirname, 'buket.mp4');

app.get(['/', '/index.html'], (_req, res) => {
  res.sendFile(HTML_FILE, {
    headers: {
      'Cache-Control': 'no-cache',
    },
  });
});

app.get('/buket.mp4', (_req, res) => {
  res.sendFile(VIDEO_FILE, {
    acceptRanges: true,
    headers: {
      'Content-Type': 'video/mp4',
      'Accept-Ranges': 'bytes',
      'Cache-Control': 'public, max-age=86400',
    },
  });
});

app.get('/health', (_req, res) => {
  res.status(200).json({ status: 'ok' });
});

app.use((req, res) => {
  if (req.method === 'GET') {
    return res.sendFile(HTML_FILE, {
      headers: {
        'Cache-Control': 'no-cache',
      },
    });
  }
  return res.status(404).end();
});

app.listen(PORT, HOST, () => {
  console.log(`Server listening on http://${HOST}:${PORT}`);
});
