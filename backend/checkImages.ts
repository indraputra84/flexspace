import { db } from './src/db/index';
import { rooms } from './src/db/schema';
import { eq } from 'drizzle-orm';

async function main() {
  const allRooms = await db.select().from(rooms).limit(5);
  console.log(JSON.stringify(allRooms.map(r => ({ name: r.name, images: r.images })), null, 2));
  process.exit(0);
}

main();
