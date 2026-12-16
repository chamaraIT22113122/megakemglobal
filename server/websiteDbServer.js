/**
 * MEGAKEM CORPORATE WEBSITE — ISOLATED MONGODB API SERVER (WITH JWT ADMIN AUTH)
 * -----------------------------------------------------------------------------
 * Writes ONLY to the dedicated `megakem_corporate_web` database.
 * Hard-blocks any write target matching `megakem-loyalty` or `build-care`
 * so Loyalty & Build Care databases remain 100% untouched and isolated.
 *
 * Usage:
 *   1. Copy .env.website-db.example -> .env.website-db and fill in your credentials
 *   2. Run: node --env-file=.env.website-db server/websiteDbServer.js
 */

import http from 'node:http';
import crypto from 'node:crypto';
import { MongoClient } from 'mongodb';

const PORT = Number(process.env.WEBSITE_API_PORT || 4050);
const MONGO_URI = process.env.WEBSITE_MONGODB_URI || '';
const DB_NAME = (process.env.WEBSITE_DB_NAME || 'megakem_corporate_web').trim();
const ALLOWED_ORIGIN = process.env.WEBSITE_CORS_ORIGIN || '*';
const ADMIN_EMAIL = (process.env.WEBSITE_ADMIN_EMAIL || 'admin@megakemglobal.com').trim().toLowerCase();
const ADMIN_PASSWORD = process.env.WEBSITE_ADMIN_PASSWORD || '';
const JWT_SECRET = process.env.WEBSITE_JWT_SECRET || crypto.randomBytes(32).toString('hex');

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

if (!ADMIN_PASSWORD) {
  console.error('[CONFIG] Set WEBSITE_ADMIN_PASSWORD before starting websiteDbServer.js');
  process.exit(1);
}

const COLLECTION_MAP = {
  contact: 'web_inquiries',
  'dealer-application': 'web_dealer_applications',
  'applicator-registration': 'web_applicator_registrations',
  career: 'web_career_applications',
  products: 'web_cms_products',
  dealers: 'web_cms_dealers',
  projects: 'web_cms_projects',
  careers: 'web_cms_careers',
  state: 'web_cms_state',
};

const client = new MongoClient(MONGO_URI, { serverSelectionTimeoutMS: 12000 });
let db = null;

// Built-in HMAC-SHA256 JWT (zero extra dependencies)
function signJwt(payload, ttlSeconds = 86400) {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const now = Math.floor(Date.now() / 1000);
  const body = Buffer.from(JSON.stringify({ ...payload, iat: now, exp: now + ttlSeconds })).toString('base64url');
  const sig = crypto.createHmac('sha256', JWT_SECRET).update(`${header}.${body}`).digest('base64url');
  return `${header}.${body}.${sig}`;
}

function verifyJwt(token) {
  if (!token || typeof token !== 'string') return null;
  const parts = token.split('.');
  if (parts.length !== 3) return null;
  const [header, body, sig] = parts;
  const expected = crypto.createHmac('sha256', JWT_SECRET).update(`${header}.${body}`).digest('base64url');
  const sigBuf = Buffer.from(sig);
  const expBuf = Buffer.from(expected);
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) return null;
  try {
    const parsed = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (parsed.exp && parsed.exp < Math.floor(Date.now() / 1000)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function safeEqualStr(a, b) {
  const ba = Buffer.from(String(a || ''));
  const bb = Buffer.from(String(b || ''));
  if (ba.length !== bb.length) return false;
  return crypto.timingSafeEqual(ba, bb);
}

function requireAdmin(req) {
  const auth = req.headers.authorization || '';
  const token = auth.startsWith('Bearer ') ? auth.slice(7).trim() : '';
  return verifyJwt(token);
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json; charset=utf-8',
    'Access-Control-Allow-Origin': ALLOWED_ORIGIN,
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  });
  res.end(JSON.stringify(payload));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 5_000_000) reject(new Error('Payload too large'));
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
        auth: 'jwt-hs256',
        isolatedFrom: ['megakem-loyalty', 'build-care'],
        collections: Object.values(COLLECTION_MAP),
      });
    }

    // Admin Login (issues 24-hour signed JWT)
    if (req.method === 'POST' && url.pathname === '/api/web/auth/login') {
      const body = await readBody(req);
      const emailOk = safeEqualStr(String(body.email || '').trim().toLowerCase(), ADMIN_EMAIL);
      const passOk = safeEqualStr(String(body.password || '').trim(), ADMIN_PASSWORD);
      if (!emailOk || !passOk) {
        return sendJson(res, 401, { ok: false, error: 'Invalid admin email or password' });
      }
      const token = signJwt({ sub: ADMIN_EMAIL, role: 'admin' }, 86400);
      return sendJson(res, 200, { ok: true, token, email: ADMIN_EMAIL, expiresIn: 86400 });
    }

    if (req.method === 'GET' && url.pathname === '/api/web/auth/verify') {
      const user = requireAdmin(req);
      if (!user) return sendJson(res, 401, { ok: false, error: 'Unauthorized' });
      return sendJson(res, 200, { ok: true, user });
    }

    // Public CMS State Bundle (syncs live website edits across all visitors/devices)
    if (req.method === 'GET' && url.pathname === '/api/web/cms/bundle') {
      const doc = await db.collection('web_cms_state').findOne({ _id: 'global_cms_bundle' });
      return sendJson(res, 200, { ok: true, bundle: doc?.bundle || null, updatedAt: doc?.updatedAt || null });
    }

    // Save full CMS State Bundle (Admin JWT required)
    if (req.method === 'PUT' && url.pathname === '/api/web/cms/bundle') {
      const user = requireAdmin(req);
      if (!user) return sendJson(res, 401, { ok: false, error: 'Admin authentication required' });
      const body = await readBody(req);
      await db.collection('web_cms_state').updateOne(
        { _id: 'global_cms_bundle' },
        { $set: { bundle: body, updatedAt: new Date().toISOString(), updatedBy: user.sub } },
        { upsert: true }
      );
      return sendJson(res, 200, { ok: true, database: DB_NAME });
    }

    // Public: Store website inquiry / dealer application / applicator registration / career CV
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

    // Protected: Read all website submissions (Admin JWT required)
    if (req.method === 'GET' && url.pathname === '/api/web/submissions') {
      const user = requireAdmin(req);
      if (!user) return sendJson(res, 401, { ok: false, error: 'Admin authentication required' });
      const [inquiries, dealers, applicators, careers] = await Promise.all([
        db.collection('web_inquiries').find({}).sort({ createdAt: -1 }).limit(150).toArray(),
        db.collection('web_dealer_applications').find({}).sort({ createdAt: -1 }).limit(150).toArray(),
        db.collection('web_applicator_registrations').find({}).sort({ createdAt: -1 }).limit(150).toArray(),
        db.collection('web_career_applications').find({}).sort({ createdAt: -1 }).limit(150).toArray(),
      ]);
      return sendJson(res, 200, { ok: true, database: DB_NAME, inquiries, dealers, applicators, careers });
    }

    // Website-only CMS collections (products, dealers, projects, careers)
    const cmsMatch = url.pathname.match(/^\/api\/web\/cms\/(products|dealers|projects|careers)$/);
    if (cmsMatch) {
      const colName = COLLECTION_MAP[cmsMatch[1]];
      if (req.method === 'GET') {
        const docs = await db.collection(colName).find({}).sort({ createdAt: -1 }).limit(300).toArray();
        return sendJson(res, 200, { ok: true, database: DB_NAME, collection: colName, items: docs });
      }
      if (req.method === 'POST') {
        const user = requireAdmin(req);
        if (!user) return sendJson(res, 401, { ok: false, error: 'Admin authentication required' });
        const body = await readBody(req);
        const doc = { ...body, source: 'megakem-corporate-website', updatedAt: new Date().toISOString(), updatedBy: user.sub };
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
      console.log(`[Megakem Web DB API] Connected to isolated DB "${DB_NAME}" with JWT auth on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('[Megakem Web DB API] Connection failed:', err.message);
    process.exit(1);
  });
