import { test, expect } from '../../fixtures/test-fixtures';

const newBooking = {
  firstname: 'Deepak',
  lastname: 'Basappa',
  totalprice: 150,
  depositpaid: true,
  bookingdates: { checkin: '2027-01-10', checkout: '2027-01-12' },
  additionalneeds: 'Breakfast',
};

test.describe('Restful-booker API', () => {
  test('health check returns 201 @smoke', async ({ request }) => {
    const res = await request.get('/ping');
    expect(res.status()).toBe(201);
  });

  test('create, read, update and delete a booking', async ({ request, apiToken }) => {
    // CREATE
    const created = await request.post('/booking', { data: newBooking });
    expect(created.ok()).toBeTruthy();
    const { bookingid, booking } = await created.json();
    expect(booking).toMatchObject(newBooking);

    // READ
    const read = await request.get(`/booking/${bookingid}`);
    expect(read.status()).toBe(200);
    expect(await read.json()).toMatchObject({ firstname: 'Deepak' });

    // UPDATE (PUT needs the auth token as a cookie)
    const updated = await request.put(`/booking/${bookingid}`, {
      headers: { Cookie: `token=${apiToken}` },
      data: { ...newBooking, totalprice: 200 },
    });
    expect(updated.status()).toBe(200);
    expect((await updated.json()).totalprice).toBe(200);

    // DELETE (clean up our own data)
    const deleted = await request.delete(`/booking/${bookingid}`, {
      headers: { Cookie: `token=${apiToken}` },
    });
    expect(deleted.status()).toBe(201);

    const gone = await request.get(`/booking/${bookingid}`);
    expect(gone.status()).toBe(404);
  });

  test('update without a token is rejected (403)', async ({ request }) => {
    const created = await request.post('/booking', { data: newBooking });
    const { bookingid } = await created.json();

    const res = await request.put(`/booking/${bookingid}`, { data: newBooking });
    expect(res.status()).toBe(403);
  });

  // TODO (Task 3 in README): PATCH (partial update) of firstname only, with the token.
  test.fixme('partial update with PATCH', async () => {});
});
