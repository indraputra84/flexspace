import { db } from '../db';
import { transactions } from '../db/schema';
import { eq } from 'drizzle-orm';

export const transactionController = {
  async getAllTransactions() {
    return await db.select().from(transactions);
  },
  
  async getTransactionById(id: string) {
    const result = await db.query.transactions.findFirst({
      where: eq(transactions.id, id),
      with: {
        room: {
          with: {
            building: true
          }
        },
        building: true
      }
    });
    return result || null;
  },

  async getTransactionsByUserId(userId: string) {
    return await db.query.transactions.findMany({
      where: eq(transactions.userId, userId),
      with: {
        room: {
          with: {
            building: true
          }
        },
        building: true
      },
      orderBy: (transactions, { desc }) => [desc(transactions.createdAt)]
    });
  },

  async createTransaction(data: { 
    userId: string; 
    buildingId?: string; 
    roomId?: string; 
    startDate: string;
    endDate: string; 
    totalPrice: number; 
    type?: string;
    companyName?: string;
    employeeCount?: string;
    requestType?: string;
    additionalNotes?: string;
  }) {
    if (!data.buildingId && !data.roomId) {
      throw new Error("Either buildingId or roomId must be provided.");
    }
    
    const parsedStartDate = new Date(data.startDate);
    const now = new Date();

    if (data.roomId) {
      // Allow 5 minutes grace period for clock differences
      if (parsedStartDate.getTime() < now.getTime() - 5 * 60 * 1000) {
        throw new Error("Cannot make a booking in the past.");
      }
    } else {
      // Compare by date only for buildings/inquiries
      const startDay = new Date(parsedStartDate.getFullYear(), parsedStartDate.getMonth(), parsedStartDate.getDate());
      const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
      if (startDay.getTime() < today.getTime()) {
        throw new Error("Cannot make a booking or inquiry for a past date.");
      }
    }

    const result = await db.insert(transactions).values({
      ...data,
      totalPrice: Math.round(data.totalPrice),
      type: data.type || 'booking',
      companyName: data.companyName,
      employeeCount: data.employeeCount,
      requestType: data.requestType,
      additionalNotes: data.additionalNotes,
      startDate: new Date(data.startDate),
      endDate: new Date(data.endDate)
    }).returning();
    return result[0];
  },

  async cancelTransaction(id: string) {
    const result = await db.update(transactions)
      .set({ status: 'cancelled' })
      .where(eq(transactions.id, id))
      .returning();
    return result[0] || null;
  }
};
