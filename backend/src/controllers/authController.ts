import { db } from '../db';
import { users } from '../db/schema';
import { eq } from 'drizzle-orm';

export const authController = {
  async getUserByPhone(phoneNumber: string) {
    const result = await db.select().from(users).where(eq(users.phoneNumber, phoneNumber));
    return result[0] || null;
  },

  async createUserFromPhone(phoneNumber: string) {
    const result = await db.insert(users).values({ phoneNumber }).returning();
    return result[0];
  },

  async updateUserProfile(userId: string, data: { name?: string; email?: string; preferredLanguage?: string; location?: string }) {
    const result = await db.update(users)
      .set({ ...data, updatedAt: new Date() })
      .where(eq(users.id, userId))
      .returning();
    return result[0];
  },

  async getUserById(userId: string) {
    const result = await db.select().from(users).where(eq(users.id, userId));
    return result[0] || null;
  }
};
