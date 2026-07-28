import { db } from '../db';
import { users } from '../db/schema';
import { eq } from 'drizzle-orm';

export const userController = {
  async getAllUsers() {
    return await db.select().from(users);
  },
  
  async getUserById(id: string) {
    const result = await db.select().from(users).where(eq(users.id, id));
    return result[0] || null;
  },

  async createUser(data: { name: string; phoneNumber: string; email?: string }) {
    const result = await db.insert(users).values(data).returning();
    return result[0];
  }
};
