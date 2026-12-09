import crypto from 'crypto';
import { User } from '../models/User.js';
import { StudentProfile } from '../models/StudentProfile.js';

const TOKEN_SECRET =
  process.env.AUTH_TOKEN_SECRET || 'carrer-pluse-dev-secret-change-in-prod';

export function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${hash}`;
}

export function verifyPassword(password, storedHash) {
  const [salt, key] = (storedHash || '').split(':');
  if (!salt || !key) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(key, 'hex');
  if (derived.length !== keyBuf.length) return false;
  return crypto.timingSafeEqual(derived, keyBuf);
}

export function signToken(payload, expiresInSeconds = 60 * 60 * 24 * 7) {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString(
    'base64url'
  );
  const body = Buffer.from(
    JSON.stringify({
      ...payload,
      exp: Math.floor(Date.now() / 1000) + expiresInSeconds,
    })
  ).toString('base64url');
  const signature = crypto
    .createHmac('sha256', TOKEN_SECRET)
    .update(`${header}.${body}`)
    .digest('base64url');
  return `${header}.${body}.${signature}`;
}

export function verifyToken(token) {
  try {
    const [header, body, signature] = (token || '').split('.');
    if (!header || !body || !signature) return null;
    const expected = crypto
      .createHmac('sha256', TOKEN_SECRET)
      .update(`${header}.${body}`)
      .digest('base64url');
    if (!crypto.timingSafeEqual(Buffer.from(signature), Buffer.from(expected))) {
      return null;
    }
    const decoded = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (decoded.exp && decoded.exp < Math.floor(Date.now() / 1000)) {
      return null;
    }
    return decoded;
  } catch {
    return null;
  }
}

export async function authenticateStudent(username, password) {
  const user = await User.findOne({ username: username.trim().toLowerCase() }).select(
    '+passwordHash'
  );
  if (!user || !verifyPassword(password, user.passwordHash)) {
    return null;
  }

  user.lastLogin = new Date();
  await user.save();

  const profile = await StudentProfile.findOne({ studentId: user.studentId }).lean();
  const token = signToken({
    userId: user._id.toString(),
    studentId: user.studentId,
    username: user.username,
    role: user.role,
  });

  return {
    token,
    student: profile,
  };
}
