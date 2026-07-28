import { db } from '../db';
import { buildings } from '../db/schema';
import { eq } from 'drizzle-orm';

export const buildingController = {
  async getAllBuildings() {
    return await db.select().from(buildings);
  },
  
  async getBuildingById(id: string) {
    const result = await db.select().from(buildings).where(eq(buildings.id, id));
    return result[0] || null;
  },

  async createBuilding(data: { name: string; location: string; description?: string; category?: string; pricePerDay: number; images?: string[] }) {
    const result = await db.insert(buildings).values(data).returning();
    return result[0];
  }
};
