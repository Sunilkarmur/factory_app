import api from '../utils/api';
import { Vendor } from '../types';

export const vendorService = {
  getAll: async (): Promise<Vendor[]> => {
    const response = await api.get('/vendors');
    return response.data;
  },

  getById: async (id: string): Promise<Vendor> => {
    const response = await api.get(`/vendors/${id}`);
    return response.data;
  },

  create: async (vendor: Omit<Vendor, 'id' | 'created_at' | 'updated_at'>): Promise<Vendor> => {
    const response = await api.post('/vendors', vendor);
    return response.data;
  },

  update: async (id: string, vendor: Partial<Vendor>): Promise<Vendor> => {
    const response = await api.put(`/vendors/${id}`, vendor);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/vendors/${id}`);
  },
};