const path = require('path');
const fs = require('fs');
require('dotenv').config({ path: path.join(__dirname, '..', '.env') });

const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const bcrypt = require('bcryptjs');
const crypto = require('crypto');
const multer = require('multer');
const { nanoid } = require('nanoid');

const { db } = require('./db');
const { sendMail } = require('./mail');
const { signJwt, setAuthCookie, clearAuthCookie, requireAuth } = require('./auth');
const { validatePassword, registerSchema, loginSchema, forgotSchema, resetSchema } = require('./validators');

const PORT = Number(process.env.PORT || 8787);
const APP_URL = process.env.APP_URL || 'http://localhost:5173';

const app = express();
app.disable('x-powered-by');
// Em proxies (Vercel/Render/NGINX), isso faz req.ip funcionar direito.
app.set('trust proxy', 1);

// --- Security headers (no extra deps) ---
app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'geolocation=(), microphone=(), camera=()');
  res.setHeader('Cross-Origin-Opener-Policy', 'same-origin');
  res.setHeader('Cross-Origin-Resource-Policy', 'same-site');
  res.setHeader('Cross-Origin-Embedder-Policy', 'unsafe-none');
  next();
});

// --- CORS: allowlist (evita CORS aberto com cookies) ---
function parseCorsOrigins() {
  const raw = (process.env.CORS_ORIGINS || '').trim();
  const fromEnv = raw ? raw.split(',').map(s => s.trim()).filter(Boolean) : [];
  const defaults = [APP_URL];
  // Opcional: se você quiser explicitamente o domínio público
  if (process.env.PUBLIC_ORIGIN) defaults.push(process.env.PUBLIC_ORIGIN);
  return Array.from(new Set([...defaults, ...fromEnv]));
}
const allowedOrigins = new Set(parseCorsOrigins());

app.use(cors({
  origin: (origin, cb) => {
    // origin vazio = curl, apps nativos, mesma origem.
    if (!origin) return cb(null, true);
    if (allowedOrigins.has(origin)) return cb(null, true);
    return cb(new Error('cors_not_allowed'));
  },
  credentials: true
}));

app.use(express.json({ limit: '2mb' }));
app.use(express.urlencoded({ extended: true, limit: '50kb' }));
app.use(cookieParser());

// --- Basic rate limit (in-memory) ---
// OBS: em produção multi-instância, isso não é perfeito. Mas já corta abuso simples.
function rateLimit({ windowMs, max, keyFn }) {
  const hits = new Map();
  return (req, res, next) => {
    const now = Date.now();
    const key = keyFn ? keyFn(req) : req.ip;
    const rec = hits.get(key) || { n: 0, ts: now };
    if (now - rec.ts > windowMs) {
      hits.set(key, { n: 1, ts: now });
      return next();
    }
    if (rec.n >= max) return res.status(429).json({ error: 'too_many_requests' });
    rec.n += 1;
    hits.set(key, rec);
    next();
  };
}

// uploads
const uploadDir = path.join(__dirname, 'uploads');
if (!fs.existsSync(uploadDir)) fs.mkdirSync(uploadDir, { recursive: true });

const MIME_EXT = {
  'image/png': '.png',
  'image/jpeg': '.jpg',
  'image/webp': '.webp'
};

function isValidImageMagic(filePath, mimetype) {
  try {
    const fd = fs.openSync(filePath, 'r');
    const buf = Buffer.alloc(16);
    fs.readSync(fd, buf, 0, 16, 0);
    fs.closeSync(fd);

    if (mimetype === 'image/png') {
      return buf.slice(0, 8).equals(Buffer.from([0x89,0x50,0x4E,0x47,0x0D,0x0A,0x1A,0x0A]));
    }
    if (mimetype === 'image/jpeg') {
      return buf[0] === 0xFF && buf[1] === 0xD8 && buf[2] === 0xFF;
    }
    if (mimetype === 'image/webp') {
      return buf.slice(0, 4).toString('ascii') === 'RIFF' && buf.slice(8, 12).toString('ascii') === 'WEBP';
    }
    return false;
  } catch {
    return false;
  }
}

const storage = multer.diskStorage({
  destination: (_, __, cb) => cb(null, uploadDir),
  filename: (_, file, cb) => {
    const ext = MIME_EXT[file.mimetype] || '.bin';
    cb(null, `${Date.now()}-${nanoid(10)}${ext}`);
  }
});

const upload = multer({
  storage,
  limits: { fileSize: 2 * 1024 * 1024 },
  fileFilter: (_, file, cb) => {
    const ok = Object.keys(MIME_EXT).includes(file.mimetype);
    cb(ok ? null : new Error('invalid_file_type'), ok);
  }
});

app.use('/api/uploads', express.static(uploadDir));

function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
}

function hashCode(code) {
  return crypto.createHash('sha256').update(String(code)).digest('hex');
}

function make6DigitCode() {
  // crypto-safe
  const n = crypto.randomInt(0, 1000000);
  return String(n).padStart(6, '0');
}

function userPublic(row) {
  return {
    id: row.id,
    name: row.name,
    email: row.email,
    age: row.age,
    avatarUrl: row.avatar_path ? `/api/uploads/${path.basename(row.avatar_path)}` : null,
    provider: row.provider,
    emailVerified: !!row.email_verified,
    createdAt: row.created_at
  };
}

// Basic rate limit (in-memory) for login attempts (ip+email)
const attempts = new Map(); // key: ip+email
function allowAttempt(ip, email) {
  const key = `${ip}|${email}`;
  const now = Date.now();
  const rec = attempts.get(key) || { n: 0, ts: now };
  if (now - rec.ts > 10 * 60 * 1000) { // reset after 10 min
    attempts.set(key, { n: 1, ts: now });
    return true;
  }
  if (rec.n >= 10) return false;
  rec.n += 1;
  attempts.set(key, rec);
  return true;
}

app.get('/api/health', (_, res) => res.json({ ok: true }));

// Register
app.post('/api/auth/register',
  rateLimit({ windowMs: 60 * 60 * 1000, max: 20 }),
  async (req, res) => {
    try {
      const parsed = registerSchema.safeParse({
        ...req.body,
        age: Number(req.body.age),
        accept18: !!req.body.accept18
      });
      if (!parsed.success) {
        return res.status(400).json({ error: 'validation', details: parsed.error.issues });
      }

      const { name, email, age, password } = parsed.data;
      const pw = validatePassword(password);
      if (!pw.ok) return res.status(400).json({ error: 'weak_password', reason: pw.reason });

      const exists = db.prepare('SELECT id FROM users WHERE email = ?').get(email.toLowerCase());
      if (exists) return res.status(409).json({ error: 'email_in_use' });

      const id = nanoid(12);
      const password_hash = await bcrypt.hash(password, 10);
      const created_at = new Date().toISOString();

      db.prepare(`INSERT INTO users (id, name, email, age, password_hash, provider, created_at)
        VALUES (?, ?, ?, ?, ?, 'email', ?)`)
        .run(id, name.trim(), email.toLowerCase(), age, password_hash, created_at);

      // Email verification code (6 digits)
      const code = make6DigitCode();
      const verId = nanoid(12);
      const createdAt = new Date().toISOString();
      const expiresAt = new Date(Date.now() + 30 * 60 * 1000).toISOString();
      db.prepare(`INSERT INTO email_verifications (id, user_id, code_hash, expires_at, created_at)
        VALUES (?, ?, ?, ?, ?)`).run(verId, id, hashCode(code), expiresAt, createdAt);

      await sendMail({
        to: email,
        subject: 'Confirme seu e-mail – Eutanásia Wiki',
        text:
          `Olá, ${name}!\n\n` +
          `Seu código de confirmação é: ${code}\n\n` +
          `Esse código expira em 30 minutos.\n\n` +
          `Se você não criou essa conta, ignore este e-mail.\n\n` +
          `— Equipe Eutanásia (eutanasiawiki@gmail.com)`
      });

      const token = signJwt({ id, email: email.toLowerCase() });
      setAuthCookie(res, token);

      const row = db.prepare('SELECT * FROM users WHERE id = ?').get(id);
      return res.json({ user: userPublic(row) });
    } catch (e) {
      console.error(e);
      return res.status(500).json({ error: 'server_error' });
    }
  }
);

// Login
app.post('/api/auth/login',
  rateLimit({ windowMs: 10 * 60 * 1000, max: 50 }),
  async (req, res) => {
    try {
      const parsed = loginSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: 'validation' });

      const email = parsed.data.email.toLowerCase();
      if (!allowAttempt(req.ip, email)) return res.status(429).json({ error: 'too_many_attempts' });

      const row = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
      if (!row) return res.status(401).json({ error: 'invalid_credentials' });
      if (row.provider !== 'email') return res.status(401).json({ error: 'use_provider', provider: row.provider });

      const ok = await bcrypt.compare(parsed.data.password, row.password_hash || '');
      if (!ok) return res.status(401).json({ error: 'invalid_credentials' });

      const token = signJwt({ id: row.id, email });
      setAuthCookie(res, token);

      return res.json({ user: userPublic(row) });
    } catch (e) {
      console.error(e);
      return res.status(500).json({ error: 'server_error' });
    }
  }
);

// Request email verification code (re-send)
app.post('/api/auth/request-email-code',
  requireAuth,
  rateLimit({ windowMs: 10 * 60 * 1000, max: 5, keyFn: (req) => `${req.ip}|${req.user.id}` }),
  async (req, res) => {
    try {
      const row = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id);
      if (!row) return res.status(401).json({ error: 'not_authenticated' });
      if (row.provider !== 'email') return res.status(400).json({ error: 'unsupported_provider' });
      if (row.email_verified) return res.json({ ok: true, alreadyVerified: true });

      const code = make6DigitCode();
      const verId = nanoid(12);
      const createdAt = new Date().toISOString();
      const expiresAt = new Date(Date.now() + 30 * 60 * 1000).toISOString();
      db.prepare(`INSERT INTO email_verifications (id, user_id, code_hash, expires_at, created_at)
        VALUES (?, ?, ?, ?, ?)`).run(verId, row.id, hashCode(code), expiresAt, createdAt);

      await sendMail({
        to: row.email,
        subject: 'Seu código de confirmação – Eutanásia Wiki',
        text:
          `Olá, ${row.name}!\n\n` +
          `Seu código de confirmação é: ${code}\n\n` +
          `Esse código expira em 30 minutos.\n\n` +
          `— Equipe Eutanásia (eutanasiawiki@gmail.com)`
      });

      return res.json({ ok: true });
    } catch (e) {
      console.error(e);
      return res.status(500).json({ error: 'server_error' });
    }
  }
);

// Verify email with code
app.post('/api/auth/verify-email',
  requireAuth,
  rateLimit({ windowMs: 10 * 60 * 1000, max: 15, keyFn: (req) => `${req.ip}|${req.user.id}` }),
  (req, res) => {
    try {
      const code = (req.body && req.body.code ? String(req.body.code) : '').trim();
      if (!/^\d{6}$/.test(code)) return res.status(400).json({ error: 'invalid_code' });

      const row = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id);
      if (!row) return res.status(401).json({ error: 'not_authenticated' });
      if (row.email_verified) return res.json({ ok: true, user: userPublic(row) });

      const ver = db.prepare(`SELECT * FROM email_verifications
        WHERE user_id = ? AND code_hash = ? AND used = 0
        ORDER BY created_at DESC LIMIT 1`).get(row.id, hashCode(code));

      if (!ver) return res.status(400).json({ error: 'invalid_code' });
      if (new Date(ver.expires_at).getTime() < Date.now()) {
        return res.status(400).json({ error: 'expired_code' });
      }

      db.prepare('UPDATE email_verifications SET used = 1 WHERE id = ?').run(ver.id);
      db.prepare('UPDATE users SET email_verified = 1 WHERE id = ?').run(row.id);

      const updated = db.prepare('SELECT * FROM users WHERE id = ?').get(row.id);
      return res.json({ ok: true, user: userPublic(updated) });
    } catch (e) {
      console.error(e);
      return res.status(500).json({ error: 'server_error' });
    }
  }
);

// Me
app.get('/api/auth/me', requireAuth, (req, res) => {
  const row = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id);
  if (!row) return res.status(401).json({ error: 'not_authenticated' });
  return res.json({ user: userPublic(row) });
});

// Logout
app.post('/api/auth/logout', (req, res) => {
  clearAuthCookie(res);
  return res.json({ ok: true });
});

// Forgot password
app.post('/api/auth/forgot-password',
  rateLimit({ windowMs: 60 * 60 * 1000, max: 20 }),
  async (req, res) => {
    try {
      const parsed = forgotSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: 'validation' });

      const email = parsed.data.email.toLowerCase();
      const row = db.prepare('SELECT * FROM users WHERE email = ?').get(email);

      // Always return ok (avoid user enumeration)
      if (!row || row.provider !== 'email') {
        return res.json({ ok: true });
      }

      const token = nanoid(32);
      const token_hash = hashToken(token);
      const id = nanoid(12);
      const created_at = new Date().toISOString();
      const expires_at = new Date(Date.now() + 15 * 60 * 1000).toISOString();

      db.prepare(`INSERT INTO password_resets (id, user_id, token_hash, expires_at, created_at)
        VALUES (?, ?, ?, ?, ?)`) 
        .run(id, row.id, token_hash, expires_at, created_at);

      const link = `${APP_URL}/reset-password/${token}`;
      await sendMail({
        to: email,
        subject: 'Redefinição de senha – Eutanásia',
        text: `Olá, ${row.name}!\n\nRecebemos um pedido para redefinir sua senha.\n\nAbra: ${link}\n\nEsse link expira em 15 minutos.\nSe você não pediu isso, ignore este e-mail.`
      });

      return res.json({ ok: true });
    } catch (e) {
      console.error(e);
      return res.status(500).json({ error: 'server_error' });
    }
  }
);

// Reset password
app.post('/api/auth/reset-password',
  rateLimit({ windowMs: 60 * 60 * 1000, max: 20 }),
  async (req, res) => {
    try {
      const parsed = resetSchema.safeParse(req.body);
      if (!parsed.success) return res.status(400).json({ error: 'validation', details: parsed.error.issues });

      const { token, password } = parsed.data;
      const pw = validatePassword(password);
      if (!pw.ok) return res.status(400).json({ error: 'weak_password', reason: pw.reason });

      const token_hash = hashToken(token);
      const reset = db.prepare('SELECT * FROM password_resets WHERE token_hash = ? AND used = 0').get(token_hash);
      if (!reset) return res.status(400).json({ error: 'invalid_token' });

      if (new Date(reset.expires_at).getTime() < Date.now()) {
        return res.status(400).json({ error: 'expired_token' });
      }

      const password_hash = await bcrypt.hash(password, 10);
      db.prepare('UPDATE users SET password_hash = ? WHERE id = ?').run(password_hash, reset.user_id);
      db.prepare('UPDATE password_resets SET used = 1 WHERE id = ?').run(reset.id);

      return res.json({ ok: true });
    } catch (e) {
      console.error(e);
      return res.status(500).json({ error: 'server_error' });
    }
  }
);

// Account update (name + avatar)
app.put('/api/account',
  requireAuth,
  rateLimit({ windowMs: 60 * 60 * 1000, max: 60, keyFn: (req) => `${req.ip}|${req.user.id}` }),
  upload.single('avatar'),
  (req, res) => {
    try {
      const row = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id);
      if (!row) return res.status(401).json({ error: 'not_authenticated' });

      const name = (req.body.name || '').toString().trim();
      let avatar_path = row.avatar_path;

      if (req.file) {
        const ok = isValidImageMagic(req.file.path, req.file.mimetype);
        if (!ok) {
          try { fs.unlinkSync(req.file.path); } catch {}
          return res.status(400).json({ error: 'invalid_file_type' });
        }
        avatar_path = req.file.path;
      }

      if (name && name.length >= 2 && name.length <= 80) {
        db.prepare('UPDATE users SET name = ?, avatar_path = ? WHERE id = ?').run(name, avatar_path, row.id);
      } else {
        db.prepare('UPDATE users SET avatar_path = ? WHERE id = ?').run(avatar_path, row.id);
      }

      const updated = db.prepare('SELECT * FROM users WHERE id = ?').get(row.id);
      return res.json({ user: userPublic(updated) });
    } catch (e) {
      console.error(e);
      return res.status(500).json({ error: 'server_error' });
    }
  }
);

// --- Error handler (multer/cors/etc) ---
app.use((err, req, res, next) => {
  if (!err) return next();
  if (err.message === 'invalid_file_type') {
    return res.status(400).json({ error: 'invalid_file_type' });
  }
  if (err.message === 'cors_not_allowed') {
    return res.status(403).json({ error: 'cors_not_allowed' });
  }
  if (err.code === 'LIMIT_FILE_SIZE') {
    return res.status(413).json({ error: 'file_too_large' });
  }
  console.error(err);
  return res.status(500).json({ error: 'server_error' });
});

app.listen(PORT, () => {
  console.log(`Auth server on http://localhost:${PORT}`);
  console.log(`APP_URL: ${APP_URL}`);
  console.log(`CORS_ORIGINS: ${Array.from(allowedOrigins).join(', ')}`);
});
