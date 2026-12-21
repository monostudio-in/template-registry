import express from 'express';

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.get('/', (_req, res) => {
  res.json({ ok: true, message: 'Express API is running!' });
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'healthy', uptime: Math.round(process.uptime()) });
});

app.listen(PORT, () => {
  console.log(`Server listening on http://localhost:${PORT}`);
});
