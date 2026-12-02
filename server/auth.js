import { timingSafeEqual } from 'node:crypto';
import rateLimit from 'express-rate-limit';
import dotenv from 'dotenv';

dotenv.config();

/**
 * Admin authentication.
 *
 * The admin panel authenticates with a single shared secret sent as a bearer
 * token. This previously defaulted to the literal 'admin123' when
 * ADMIN_PASSWORD was unset — and ADMIN_PASSWORD was not in .env.example, so a
 * deployment would silently ship with a guessable admin credential.
 *
 * There is now no default: the process refuses to start without one.
 */
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD;
const MIN_LENGTH = 16;

if (!ADMIN_PASSWORD) {
  throw new Error(
    '[config] ADMIN_PASSWORD is required but was not set. See .env.example. ' +
      'Generate one with: openssl rand -base64 24',
  );
}
if (ADMIN_PASSWORD.length < MIN_LENGTH) {
  throw new Error(
    `[config] ADMIN_PASSWORD must be at least ${MIN_LENGTH} characters. ` +
      'Generate one with: openssl rand -base64 24',
  );
}

const EXPECTED = Buffer.from(ADMIN_PASSWORD, 'utf8');

/**
 * Compare in constant time.
 *
 * `===` on secrets returns as soon as two bytes differ, so response latency
 * leaks how much of a guess was correct. timingSafeEqual requires equal-length
 * buffers, so length is checked first — that only reveals the secret's length.
 */
function secretMatches(candidate) {
  const given = Buffer.from(candidate, 'utf8');
  if (given.length !== EXPECTED.length) return false;
  return timingSafeEqual(given, EXPECTED);
}

export function checkAdminAuth(req) {
  const authHeader = req.headers.authorization;
  if (!authHeader) return false;

  const token = authHeader.replace(/^Bearer\s+/i, '');
  if (!token) return false;

  return secretMatches(token);
}

/**
 * A single shared secret means brute force is the obvious attack, so every
 * admin route is rate limited. Attaching it here rather than in index.js means
 * a new admin route cannot forget it.
 */
const adminLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 30,
  standardHeaders: true,
  legacyHeaders: false,
  // Preflight carries no credentials and must not consume the budget.
  skip: (req) => req.method === 'OPTIONS',
  message: { success: false, error: 'Too many attempts, please try again later.' },
});

function verifyAdmin(req, res, next) {
  if (req.method === 'OPTIONS') return next();
  if (checkAdminAuth(req)) return next();

  return res
    .status(401)
    .json({ success: false, error: 'Unauthorized. Invalid admin password.' });
}

/**
 * Express accepts an array as middleware, so existing call sites
 * (`router.post('/', requireAdminAuth, handler)`) pick up the limiter unchanged.
 */
export const requireAdminAuth = [adminLimiter, verifyAdmin];
