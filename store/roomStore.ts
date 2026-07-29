import { create } from 'zustand';
import api from '../lib/api';

export interface Room {
  id: string;
  buildingId: string;
  name: string;
  capacity: number;
  pricePerDay: number;
  description: string | null;
  maxBookHours: number | null;
  minBookHours: number | null;
  operatingHours: string | null;
  facilities: string[] | null;
  images: string[] | null;
  createdAt: string;
  updatedAt: string;
  building?: any;
}

interface RoomState {
  currentRoom: Room | null;
  isLoading: boolean;
  error: string | null;
  
  fetchRoomById: (id: string) => Promise<void>;
}

export const useRoomStore = create<RoomState>((set) => ({
  currentRoom: null,
  isLoading: false,
  error: null,

  fetchRoomById: async (id: string) => {
    set({ isLoading: true, error: null, currentRoom: null });
    try {
      const response = await api.get(`/rooms/${id}`);
      set({ currentRoom: response.data, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message || 'Failed to fetch room details' });
    }
  },
}));
