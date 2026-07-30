import { create } from 'zustand';
import api from '../lib/api';

export interface Building {
  id: string;
  name: string;
  location: string;
  description: string | null;
  category: string | null;
  pricePerDay: number;
  pricePerMonth: number | null;
  contractPeriod: string | null;
  images: string[] | null;
  size: string | null;
  capacity: string | null;
  operatingHours: string | null;
  facilities: string[] | null;
  services: string[] | null;
  createdAt: string;
  updatedAt: string;
  rooms?: any[];
}

interface BuildingState {
  buildings: Building[];
  currentBuilding: Building | null;
  isLoading: boolean;
  error: string | null;
  
  fetchBuildings: () => Promise<void>;
  fetchBuildingById: (id: string) => Promise<void>;
}

export const useBuildingStore = create<BuildingState>((set) => ({
  buildings: [],
  currentBuilding: null,
  isLoading: false,
  error: null,

  fetchBuildings: async () => {
    set({ isLoading: true, error: null });
    try {
      const response = await api.get('/buildings');
      set({ buildings: response.data, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message || 'Failed to fetch buildings' });
    }
  },

  fetchBuildingById: async (id: string) => {
    set({ isLoading: true, error: null, currentBuilding: null });
    try {
      const response = await api.get(`/buildings/${id}`);
      set({ currentBuilding: response.data, isLoading: false });
    } catch (error: any) {
      set({ isLoading: false, error: error.message || 'Failed to fetch building details' });
    }
  },
}));
