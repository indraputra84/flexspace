import { db } from './src/db/index';
import { rooms } from './src/db/schema';
import { eq } from 'drizzle-orm';

async function main() {
  const allRooms = await db.select().from(rooms);
  
  for (const room of allRooms) {
    if (room.images && room.images.length > 0) {
      const updatedImages = room.images.map(img => 
        img.includes('photo-1582653211939-95a6ec89f417') 
          ? 'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&q=80' 
          : img
      );
      
      // Update room if images changed
      if (JSON.stringify(room.images) !== JSON.stringify(updatedImages)) {
        await db.update(rooms).set({ images: updatedImages }).where(eq(rooms.id, room.id));
      }
    }
  }
  
  console.log("Updated broken images in DB successfully!");
  process.exit(0);
}

main();
