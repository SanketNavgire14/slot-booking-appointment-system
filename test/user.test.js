import test from 'node:test';
import assert from 'node:assert/strict';
import restrict from '../src/middleware/rbac.middleware.js';
import { updateProfileSchema } from '../src/validator/user.validator.js';

test('role middleware permits only explicitly allowed roles', () => {
    const run = (role) => {
        let error;
        let proceeded = false;
        restrict('ADMIN')({ user: role ? { role } : undefined }, {}, (value) => {
            error = value;
            proceeded = !value;
        });
        return { error, proceeded };
    };
    assert.equal(run('ADMIN').proceeded, true);
    assert.equal(run('USER').error.statusCode, 403);
    assert.equal(run(undefined).error.statusCode, 403);
});

test('self-service profile schema rejects role escalation and empty updates', () => {
    assert.equal(updateProfileSchema.safeParse({ role: 'ADMIN' }).success, false);
    assert.equal(updateProfileSchema.safeParse({}).success, false);
    assert.equal(updateProfileSchema.safeParse({ name: 'Updated Name' }).success, true);
});
