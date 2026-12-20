import test from 'node:test';
import assert from 'node:assert/strict';
import { registerSchema, loginSchema } from '../src/validator/auth.validator.js';

test('auth schemas normalize emails and accept valid credentials', () => {
    const parsed = registerSchema.safeParse({ name: 'Test User', email: 'User@Example.com', password: 'a-strong-password' });
    assert.equal(parsed.success, true);
    assert.equal(parsed.data.email, 'user@example.com');
});

test('auth schemas reject weak passwords and malformed email', () => {
    assert.equal(loginSchema.safeParse({ email: 'nope', password: 'short' }).success, false);
});
