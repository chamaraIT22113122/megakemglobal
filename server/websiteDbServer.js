/**
 * MEGAKEM CORPORATE WEBSITE — ISOLATED MONGODB API SERVER
 * -----------------------------------------------------------------------------
 * Writes ONLY to the dedicated `megakem_corporate_web` database.
 * Hard-blocks any write target matching `megakem-loyalty` or `build-care`
 * so Loyalty & Build Care databases remain 100% untouched and isolated.
 *
 * Usage:
 *   1. Copy .env.website-db.example -> .env.website-db and set WEBSITE_MONGODB_URI
 *   2. Run: node server/websiteDbServer.js
 */

import http from 'node:http';
import { MongoClient } from 'mongodb';

const PORT = Number(process.env.WEBSITE_API_PORT || 4050);
const MONGO_URI = process.env.WEBSITE_MONGODB_URI || '';
const DB_NAME = (process.env.WEBSITE_DB_NAME || 'megakem_corporate_web').trim();
const ALLOWED_ORIGIN = process.env.WEBSITE_CORS_ORIGIN || '*';

// Hard safety guardrail: NEVER allow writes into Loyalty or Build Care databases
const PROTECTED_DBS = ['megakem-loyalty', 'megakem_loyalty', 'build-care', 'build_care', 'buildcare'];
if (PROTECTED_DBS.includes(DB_NAME.toLowerCase())) {
  console.error(
    `[SAFETY BLOCK] Refusing to start: WEBSITE_DB_NAME="${DB_NAME}" is a protected database. Use an isolated DB such as "megakem_corporate_web".`
  );
  process.exit(1);
}

if (!MONGO_URI) {
  console.error('[CONFIG] Set WEBSITE_MONGODB_URI before starting websiteDbServer.js');
  process.exit(1);
}

const COLLECTION_MAP = {
  contact: 'web_inquiries',
  'dealer-application': 'web_dealer_applications',
  career: 'web_career_applications',
  products: 'web_cms_products',
  projects: 'web_cms_projects',
  careers: 'web_cms_careers',
};

const client = new MongoClient(MONGO_URI, { serverSelectionTimeoutMS: 12000 });
let db = null;

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  });
  res.end(JSON.stringify(payload));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 1_000_000) reject(new Error('Payload too large'));
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON payload'));
      }
    });
    req.on('error', reject);
  });
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    return sendJson(res, 204, {});
  }

  const url = new URL(req.url || '/', `http://${req.headers.host}`);

  try {
    if (req.method === 'GET' && url.pathname === '/api/web/health') {
      return sendJson(res, 200, {
        ok: true,
        database: DB_NAME,
        isolatedFrom: ['megakem-loyalty', 'build-care'],
        collections: Object.values(COLLECTION_MAP),
      });
    }

    // Store website inquiry / dealer application / career application in isolated DB
    if (req.method === 'POST' && url.pathname === '/api/web/submissions') {
      const body = await readBody(req);
      const colName = COLLECTION_MAP[body.type] || 'web_inquiries';
      const doc = {
        ...body,
        source: 'megakem-corporate-website',
        status: 'New',
        createdAt: new Date().toISOString(),
      };
      const result = await db.collection(colName).insertOne(doc);
      return sendJson(res, 201, { ok: true, database: DB_NAME, collection: colName, id: result.insertedId });
    }

    if (req.method === 'GET' && url.pathname === '/api/web/submissions') {
      const [inquiries, dealers, careers] = await Promise.all([
        db.collection('web_inquiries').find({}).sort({ createdAt: -1 }).limit(100).toArray(),
        db.collection('web_dealer_applications').find({}).sort({ createdAt: -1 }).limit(100).toArray(),
        db.collection('web_career_applications').find({}).sort({ createdAt: -1 }).limit(100).toArray(),
      ]);
      return sendJson(res, 200, { ok: true, database: DB_NAME, inquiries, dealers, careers });
    }

    // Store website-only CMS products / projects / careers
    const cmsMatch = url.pathname.match(/^\/api\/web\/cms\/(products|projects|careers)$/);
    if (cmsMatch) {
      const colName = COLLECTION_MAP[cmsMatch[1]];
      if (req.method === 'GET') {
        const docs = await db.collection(colName).find({}).sort({ createdAt: -1 }).limit(200).toArray();
        return sendJson(res, 200, { ok: true, database: DB_NAME, collection: colName, items: docs });
      }
      if (req.method === 'POST') {
        const body = await readBody(req);
        const doc = { ...body, source: 'megakem-corporate-website', createdAt: new Date().toISOString() };
        const result = await db.collection(colName).insertOne(doc);
        return sendJson(res, 201, { ok: true, database: DB_NAME, collection: colName, id: result.insertedId });
      }
    }

    return sendJson(res, 404, { ok: false, error: 'Route not found' });
  } catch (err) {
    return sendJson(res, 500, { ok: false, error: err.message });
  }
});

client
  .connect()
  .then(() => {
    db = client.db(DB_NAME);
    server.listen(PORT, () => {
      console.log(`[Megakem Web DB API] Connected to isolated DB "${DB_NAME}" on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('[Megakem Web DB API] Connection failed:', err.message);
    process.exit(1);
  });
