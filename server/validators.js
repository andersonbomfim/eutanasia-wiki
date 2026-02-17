const { z } = require('zod');

const passwordPolicy = {
  minLen: 8,
  number: /\d/,
  symbol: /[^A-Za-z0-9]/,
  letter: /[A-Za-z]/
};

function validatePassword(pw) {
  if (typeof pw !== 'string') return { ok: false, reason: 'invalid' };
  if (pw.length < passwordPolicy.minLen) return { ok: false, reason: 'min' };
  if (!passwordPolicy.number.test(pw)) return { ok: false, reason: 'number' };
  if (!passwordPolicy.symbol.test(pw)) return { ok: false, reason: 'symbol' };
  if (!passwordPolicy.letter.test(pw)) return { ok: false, reason: 'letter' };
  return { ok: true };
}

const registerSchema = z.object({
  name: z.string().min(2).max(80),
  email: z.string().email(),
  age: z.number().int().min(18).max(120),
  password: z.string().min(8),
  confirmPassword: z.string().min(8),
  accept18: z.boolean()
}).refine((v) => v.password === v.confirmPassword, { path: ['confirmPassword'], message: 'password_mismatch' })
  .refine((v) => v.accept18 === true, { path: ['accept18'], message: 'must_accept_18' });

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1)
});

const forgotSchema = z.object({ email: z.string().email() });
const resetSchema = z.object({ token: z.string().min(10), password: z.string().min(8), confirmPassword: z.string().min(8) })
  .refine((v) => v.password === v.confirmPassword, { path: ['confirmPassword'], message: 'password_mismatch' });

module.exports = { passwordPolicy, validatePassword, registerSchema, loginSchema, forgotSchema, resetSchema };
