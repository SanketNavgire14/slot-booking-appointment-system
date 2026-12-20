import test from 'node:test';
import assert from 'node:assert/strict';
import { randomUUID } from 'node:crypto';

test('parallel overlapping bookings allow at most one reservation', {
    skip: process.env.RUN_DB_TESTS !== '1' ? 'Set RUN_DB_TESTS=1 with a migrated test database' : false
}, async () => {
    const [{ default: prisma }, { bookAppointment }] = await Promise.all([
        import('../src/config/dataBase.js'),
        import('../src/service/booking.service.js')
    ]);
    const suffix = randomUUID();
    let userId;
    let providerId;

    try {
        await prisma.$connect();
        const user = await prisma.user.create({
            data: { name: 'Concurrency Test', email: `test-${suffix}@example.test`, password: 'test-only-password' },
            select: { id: true }
        });
        userId = user.id;
        const provider = await prisma.provider.create({
            data: { userId, name: 'Test Provider', specialist: 'Testing', slotDurationMinutes: 30 },
            select: { id: true }
        });
        providerId = provider.id;
        const startTime = new Date(Date.now() + 2 * 24 * 60 * 60 * 1000);
        startTime.setSeconds(0, 0);

        const results = await Promise.allSettled([
            bookAppointment(userId, providerId, startTime),
            bookAppointment(userId, providerId, startTime)
        ]);
        assert.equal(results.filter((result) => result.status === 'fulfilled').length, 1);
        assert.equal(results.filter((result) => result.status === 'rejected' && result.reason.statusCode === 409).length, 1);
    } finally {
        if (providerId) await prisma.bookings.deleteMany({ where: { providerId } });
        if (providerId) await prisma.provider.delete({ where: { id: providerId } }).catch(() => {});
        if (userId) await prisma.user.delete({ where: { id: userId } }).catch(() => {});
        await prisma.$disconnect();
    }
});
