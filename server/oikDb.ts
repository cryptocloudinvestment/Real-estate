import { DatabaseSync } from 'node:sqlite';
import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';
import type { QuoteStatus, QuoteSubmission } from '../shared/oikTypes.ts';

const DATA_DIR = path.resolve(process.cwd(), 'data');
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true });
}

const DB_PATH = path.join(DATA_DIR, 'oik_optimum.db');
const db = new DatabaseSync(DB_PATH);
db.exec('PRAGMA journal_mode = WAL;');

export function initOikDatabase(): void {
  db.exec(`
    CREATE TABLE IF NOT EXISTS quote_submissions (
      id TEXT PRIMARY KEY,
      reference_code TEXT NOT NULL UNIQUE,
      name TEXT NOT NULL,
      phone TEXT NOT NULL,
      email TEXT NOT NULL,
      service TEXT NOT NULL,
      message TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      created_at TEXT NOT NULL,
      updated_at TEXT NOT NULL
    );

    CREATE INDEX IF NOT EXISTS idx_quote_created_at
      ON quote_submissions(created_at DESC);
    CREATE INDEX IF NOT EXISTS idx_quote_status
      ON quote_submissions(status);
  `);
}

function mapRow(row: Record<string, unknown>): QuoteSubmission {
  return {
    id: String(row.id),
    referenceCode: String(row.reference_code),
    name: String(row.name),
    phone: String(row.phone),
    email: String(row.email),
    service: String(row.service),
    message: String(row.message),
    status: (String(row.status) as QuoteStatus) || 'new',
    createdAt: String(row.created_at),
    updatedAt: String(row.updated_at),
  };
}

function generateReferenceCode(): string {
  const datePart = new Date().toISOString().slice(2, 10).replace(/-/g, '');
  const randomPart = crypto.randomBytes(2).toString('hex').toUpperCase();
  return `OIK-${datePart}-${randomPart}`;
}

export function createQuoteSubmission(input: {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}): QuoteSubmission {
  const id = crypto.randomUUID();
  const now = new Date().toISOString();
  const insert = db.prepare(
    `INSERT INTO quote_submissions (
      id, reference_code, name, phone, email, service, message, status, created_at, updated_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, 'new', ?, ?)`,
  );

  let referenceCode = '';
  for (let attempt = 0; attempt < 5; attempt += 1) {
    referenceCode = generateReferenceCode();
    try {
      insert.run(
        id,
        referenceCode,
        input.name,
        input.phone,
        input.email,
        input.service,
        input.message,
        now,
        now,
      );
      break;
    } catch (err) {
      if (String((err as { code?: string }).code).includes('CONSTRAINT') && attempt < 4) {
        continue;
      }
      throw err;
    }
  }

  const row = db
    .prepare(`SELECT * FROM quote_submissions WHERE id = ? LIMIT 1`)
    .get(id) as Record<string, unknown>;
  return mapRow(row);
}

export function listQuoteSubmissions(statusFilter?: string, search?: string): QuoteSubmission[] {
  const rows = db
    .prepare(`SELECT * FROM quote_submissions ORDER BY created_at DESC LIMIT 300`)
    .all() as Array<Record<string, unknown>>;

  let items = rows.map(mapRow);

  if (statusFilter && statusFilter !== 'all') {
    items = items.filter((item) => item.status === statusFilter);
  }

  const q = search?.trim().toLowerCase();
  if (q) {
    items = items.filter(
      (item) =>
        item.name.toLowerCase().includes(q) ||
        item.email.toLowerCase().includes(q) ||
        item.phone.toLowerCase().includes(q) ||
        item.service.toLowerCase().includes(q) ||
        item.referenceCode.toLowerCase().includes(q) ||
        item.message.toLowerCase().includes(q),
    );
  }

  return items;
}

export function updateQuoteStatus(id: string, status: QuoteStatus): QuoteSubmission | null {
  const existing = db
    .prepare(`SELECT id FROM quote_submissions WHERE id = ? LIMIT 1`)
    .get(id) as { id: string } | undefined;

  if (!existing) return null;

  const now = new Date().toISOString();
  db.prepare(
    `UPDATE quote_submissions SET status = ?, updated_at = ? WHERE id = ?`,
  ).run(status, now, id);

  const row = db
    .prepare(`SELECT * FROM quote_submissions WHERE id = ? LIMIT 1`)
    .get(id) as Record<string, unknown>;
  return mapRow(row);
}

export function deleteQuoteSubmission(id: string): boolean {
  const result = db.prepare(`DELETE FROM quote_submissions WHERE id = ?`).run(id);
  return Number(result.changes) > 0;
}
