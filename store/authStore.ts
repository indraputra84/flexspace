import * as SecureStore from 'expo-secure-store';
import { Platform } from 'react-native';
import { create } from 'zustand';
import api from '../lib/api';
import { useTransactionStore } from './transactionStore';

interface User {
  id: string;
  phoneNumber: string;
  name?: string;
  email?: string;
  preferredLanguage?: string;
  location?: string;
}

interface AuthState {
  user: User | null;
  isLoading: boolean;
  error: string | null;

  // Actions
  requestOTP: (phoneNumber: string) => Promise<boolean>;
  verifyOTP: (phoneNumber: string, otp: string) => Promise<boolean>;
  fetchProfile: () => Promise<void>;
  updateProfile: (data: Partial<User>) => Promise<boolean>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isLoading: false,
  error: null,

  requestOTP: async (phoneNumber: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.post('/auth/request-otp', { phoneNumber });
      set({ isLoading: false });
      return response.data.success;
    } catch (error: any) {
      set({ isLoading: false, error: error.response?.data?.error || 'Failed to request OTP' });
      return false;
    }
  },

  verifyOTP: async (phoneNumber: string, otp: string) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.post('/auth/verify-otp', { phoneNumber, otp });
      if (response.data.success) {
        if (Platform.OS === 'web') {
          localStorage.setItem('flexspace_jwt', response.data.token);
        } else {
          await SecureStore.setItemAsync('flexspace_jwt', response.data.token);
        }
        set({ user: response.data.user, isLoading: false });
        return true;
      }
      set({ isLoading: false, error: response.data.error || 'Invalid OTP' });
      return false;
    } catch (error: any) {
      set({ isLoading: false, error: error.response?.data?.error || 'Network error' });
      return false;
    }
  },

  fetchProfile: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get('/auth/profile');
      set({ user: response.data, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.response?.data?.error || 'Failed to fetch profile' });
    }
  },

  updateProfile: async (data: Partial<User>) => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.put('/auth/profile', data);
      set({ user: response.data, isLoading: false });
      return true;
    } catch (error: any) {
      set({ isLoading: false, error: error.response?.data?.error || 'Failed to update profile' });
      return false;
    }
  },

  logout: async () => {
    if (Platform.OS === 'web') {
      localStorage.removeItem('flexspace_jwt');
    } else {
      await SecureStore.deleteItemAsync('flexspace_jwt');
    }
    set({ user: null });
    useTransactionStore.getState().clearTransactions();
  },
}));
