import { db } from '../db';
import { rooms } from '../db/schema';
import { eq } from 'drizzle-orm';

export const roomController = {
  async getAllRooms() {
    return await db.select().from(rooms);
  },
  
  async getRoomById(id: string) {
    const result = await db.query.rooms.findFirst({
      where: eq(rooms.id, id),
      with: {
        building: true
      }
    });
    return result || null;
  },

  async createRoom(data: { 
    buildingId: string; 
    name: string; 
    capacity: number; 
    pricePerDay: number;
    images?: string[];
    description?: string;
    maxBookHours?: number;
    minBookHours?: number;
    operatingHours?: string;
    facilities?: string[];
  }) {
    const result = await db.insert(rooms).values(data).returning();
    return result[0];
  }
};
