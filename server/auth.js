const jwt = require('jsonwebtoken');

function signJwt(payload) {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET não configurado.');
  return jwt.sign(payload, secret, { expiresIn: '7d' });
}

function verifyJwt(token) {
  const secret = process.env.JWT_SECRET;
  if (!secret) throw new Error('JWT_SECRET não configurado.');
  return jwt.verify(token, secret);
}

function setAuthCookie(res, token) {
  const isProd = process.env.NODE_ENV === 'production';
  res.cookie('eut_token', token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: isProd,
    maxAge: 7 * 24 * 60 * 60 * 1000,
    path: '/'
  });
}

function clearAuthCookie(res) {
  res.clearCookie('eut_token', { path: '/' });
}

function requireAuth(req, res, next) {
  try {
    const token = req.cookies.eut_token;
    if (!token) return res.status(401).json({ error: 'not_authenticated' });
    const decoded = verifyJwt(token);
    req.user = decoded;
    next();
  } catch {
    return res.status(401).json({ error: 'not_authenticated' });
  }
}

module.exports = { signJwt, verifyJwt, setAuthCookie, clearAuthCookie, requireAuth };
