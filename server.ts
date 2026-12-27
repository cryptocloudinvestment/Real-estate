import 'dotenv/config';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express, { type Request, type Response } from 'express';
import {
  createQuoteSubmission,
  deleteQuoteSubmission,
  initOikDatabase,
  listQuoteSubmissions,
  updateQuoteStatus,
} from './server/oikDb.ts';
import type { QuoteStatus } from './shared/oikTypes.ts';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

initOikDatabase();

const app = express();
app.set('trust proxy', 1);
app.use(express.json({ limit: '1mb' }));
app.use(express.urlencoded({ extended: true, limit: '1mb' }));

const PORT =
  process.env.NODE_ENV !== 'production' &&
  process.env.NGINX_PORT &&
  process.env.PORT === process.env.NGINX_PORT
    ? Number(process.env.DEFAULT_APP_PORT) || 4178
    : Number(process.env.PORT) || 4178;

const ALLOWED_STATUSES = new Set<QuoteStatus>(['new', 'reviewed', 'quoted', 'archived']);
const rateBuckets = new Map<string, number[]>();
const INQUIRIES_ADMIN_TOKEN =
  process.env.INQUIRIES_ADMIN_TOKEN?.trim() ||
  process.env.ADMIN_PASSCODE?.trim() ||
  '';

function requireInquiriesAdmin(req: Request, res: Response): boolean {
  if (!INQUIRIES_ADMIN_TOKEN) {
    res.status(503).json({ error: 'Inquiry administration is not configured.' });
    return false;
  }

  const authorization = req.headers.authorization;
  const suppliedToken =
    typeof authorization === 'string' && authorization.startsWith('Bearer ')
      ? authorization.slice('Bearer '.length).trim()
      : '';

  const supplied = Buffer.from(suppliedToken);
  const expected = Buffer.from(INQUIRIES_ADMIN_TOKEN);
  const authorized =
    supplied.length === expected.length &&
    crypto.timingSafeEqual(supplied, expected);

  if (!authorized) {
    res.status(401).json({ error: 'Administrator authentication required.' });
    return false;
  }
  return true;
}

function getClientIp(req: Request): string {
  const fwd = req.headers['x-forwarded-for'];
  if (typeof fwd === 'string' && fwd.length > 0) {
    return fwd.split(',')[0].trim();
  }
  return req.ip || '127.0.0.1';
}

function checkRateLimit(key: string, maxRequests: number, windowMs: number): boolean {
  const now = Date.now();
  const windowStart = now - windowMs;
  const recent = (rateBuckets.get(key) || []).filter((t) => t > windowStart);
  if (recent.length >= maxRequests) {
    rateBuckets.set(key, recent);
    return false;
  }
  recent.push(now);
  rateBuckets.set(key, recent);
  if (rateBuckets.size > 2000) {
    for (const [k, stamps] of rateBuckets.entries()) {
      if (stamps.every((s) => s <= windowStart)) rateBuckets.delete(k);
    }
  }
  return true;
}

function cleanText(raw: unknown, maxLen: number): string {
  if (typeof raw !== 'string') return '';
  return raw.trim().slice(0, maxLen);
}

function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 160;
}

app.get('/api/health', (_req: Request, res: Response) => {
  res.json({ ok: true, company: 'OIK OPTIMUM CONCEPT NIG. LTD.' });
});

app.post('/api/quotes', (req: Request, res: Response) => {
  const ip = getClientIp(req);
  if (!checkRateLimit(`quote:${ip}`, 15, 15 * 60 * 1000)) {
    res.status(429).json({
      error: 'Too many quote submissions from this address. Please wait a few minutes and try again.',
    });
    return;
  }

  const name = cleanText(req.body?.name, 120);
  const phone = cleanText(req.body?.phone, 40);
  const email = cleanText(req.body?.email, 160).toLowerCase();
  const service = cleanText(req.body?.service, 100) || 'Luxury residential sales';
  const message = cleanText(req.body?.message, 2500);

  if (name.length < 2) {
    res.status(400).json({ error: 'Please enter your full name.' });
    return;
  }
  if (phone.replace(/\D/g, '').length < 7) {
    res.status(400).json({ error: 'Please enter a valid phone number.' });
    return;
  }
  if (!isValidEmail(email)) {
    res.status(400).json({ error: 'Please enter a valid email address.' });
    return;
  }
  if (message.length < 10) {
    res.status(400).json({
      error: 'Please share a brief description of your site, dimensions, or timeline.',
    });
    return;
  }

  try {
    const submission = createQuoteSubmission({ name, phone, email, service, message });
    res.status(201).json({ submission });
  } catch (err) {
    console.error('Failed to save quote submission:', err);
    res.status(500).json({ error: 'Unable to save your quote request right now. Please call 08033133990.' });
  }
});

app.get('/api/quotes', (req: Request, res: Response) => {
  if (!requireInquiriesAdmin(req, res)) return;
  const status = cleanText(req.query.status, 24);
  const search = cleanText(req.query.search, 120);
  try {
    const submissions = listQuoteSubmissions(status || undefined, search || undefined);
    res.json({ submissions });
  } catch (err) {
    console.error('Failed to list quote submissions:', err);
    res.status(500).json({ error: 'Unable to load form submissions.' });
  }
});

app.patch('/api/quotes/:id', (req: Request, res: Response) => {
  if (!requireInquiriesAdmin(req, res)) return;
  const id = cleanText(req.params.id, 80);
  const status = cleanText(req.body?.status, 24) as QuoteStatus;
  if (!id || !ALLOWED_STATUSES.has(status)) {
    res.status(400).json({ error: 'Invalid submission status.' });
    return;
  }
  const updated = updateQuoteStatus(id, status);
  if (!updated) {
    res.status(404).json({ error: 'Submission not found.' });
    return;
  }
  res.json({ submission: updated });
});

app.delete('/api/quotes/:id', (req: Request, res: Response) => {
  if (!requireInquiriesAdmin(req, res)) return;
  const id = cleanText(req.params.id, 80);
  if (!id) {
    res.status(400).json({ error: 'Invalid submission ID.' });
    return;
  }
  const removed = deleteQuoteSubmission(id);
  if (!removed) {
    res.status(404).json({ error: 'Submission not found.' });
    return;
  }
  res.json({ ok: true });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req: Request, res: Response) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`OIK Optimum Concept server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start OIK Optimum Concept server:', err);
  process.exit(1);
});
