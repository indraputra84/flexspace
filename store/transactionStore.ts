import { create } from 'zustand';
import api from '../lib/api';

export interface Transaction {
  id: string;
  userId: string;
  buildingId?: string;
  roomId?: string;
  startDate: string;
  endDate: string;
  totalPrice: number;
  status: 'active' | 'past' | 'canceled' | string;
  type?: 'booking' | 'inquiry' | string;
  createdAt: string;
  updatedAt: string;
  room?: {
    id: string;
    name: string;
    images: string[];
    building?: {
      name: string;
      location: string;
      category: string;
    };
  };
  building?: {
    id: string;
    name: string;
    images: string[];
    location: string;
    category: string;
  };
}

interface TransactionState {
  transactions: Transaction[];
  isLoading: boolean;
  error: string | null;

  fetchUserTransactions: (userId: string) => Promise<void>;
  cancelUserTransaction: (transactionId: string) => Promise<boolean>;
  clearTransactions: () => void;
}

export const useTransactionStore = create<TransactionState>((set) => ({
  transactions: [],
  isLoading: false,
  error: null,

  fetchUserTransactions: async (userId: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get(`/transactions/user/${userId}`);
      set({ transactions: response.data, isLoading: false });
    } catch (error: any) {
      set({ 
        isLoading: false, 
        error: error.response?.data?.error || 'Failed to fetch transactions' 
      });
    }
  },

  cancelUserTransaction: async (transactionId: string) => {
    set({ isLoading: true, error: null });
    try {
      await api.put(`/transactions/${transactionId}/cancel`);
      set((state) => ({
        transactions: state.transactions.map((t) =>
          t.id === transactionId ? { ...t, status: 'cancelled' } : t
        ),
        isLoading: false,
      }));
      return true;
    } catch (error: any) {
      set({ 
        isLoading: false, 
        error: error.response?.data?.error || 'Failed to cancel transaction' 
      });
      return false;
    }
  },

  clearTransactions: () => {
    set({ transactions: [], isLoading: false, error: null });
  },
}));
