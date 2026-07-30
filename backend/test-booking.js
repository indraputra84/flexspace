const fetch = require('node-fetch');

async function test() {
  const token = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiJmZDQ3MWE1My1iODEyLTRkODQtOWY1NC1iYzIwODhiNzUzZjQiLCJpYXQiOjE3ODUzNTI2MzJ9.Xp2d1GAe4mEE_QpxoFyQfvhq0w4qfI32iPB0tTM5z4Q";
  const userId = "fd471a53-b812-4d84-9f54-bc2088b753f4";
  
  // First fetch a valid building id
  const bRes = await fetch('http://localhost:3000/buildings');
  const buildings = await bRes.json();
  const buildingId = buildings[0].id;

  const res = await fetch('http://localhost:3000/transactions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${token}`
    },
    body: JSON.stringify({
      userId: userId,
      buildingId: buildingId,
      startDate: new Date('2026-07-30').toISOString(),
      endDate: new Date('2026-07-31').toISOString(),
      totalPrice: 132,
      type: 'booking'
    })
  });

  const text = await res.text();
  console.log("STATUS:", res.status);
  console.log("RESPONSE:", text);
}
test();
