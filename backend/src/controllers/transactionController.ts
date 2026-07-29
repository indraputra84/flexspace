import { db } from '../db';
import { transactions } from '../db/schema';
import { eq } from 'drizzle-orm';

export const transactionController = {
  async getAllTransactions() {
    return await db.select().from(transactions);
  },
  
  async getTransactionById(id: string) {
    const result = await db.select().from(transactions).where(eq(transactions.id, id));
    return result[0] || null;
  },

  async createTransaction(data: { 
    userId: string; 
    buildingId?: string; 
    roomId?: string; 
    startDate: string; 
    endDate: string; 
    totalPrice: number; 
  }) {
    if (!data.buildingId && !data.roomId) {
      throw new Error("Either buildingId or roomId must be provided.");
    }
    const result = await db.insert(transactions).values({
      ...data,
      totalPrice: Math.round(data.totalPrice),
      startDate: new Date(data.startDate),
      endDate: new Date(data.endDate)
    }).returning();
    return result[0];
  }
};
