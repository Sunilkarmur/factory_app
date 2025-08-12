import api from '../utils/api';
import { Purchase } from '../types';

export const purchaseService = {
  getAll: async (): Promise<Purchase[]> => {
    const response = await api.get('/purchases');
    return response.data;
  },

  getById: async (id: string): Promise<Purchase> => {
    const response = await api.get(`/purchases/${id}`);
    return response.data;
  },

  create: async (purchase: Omit<Purchase, 'id' | 'total_amount' | 'created_at' | 'updated_at' | 'vendor'>): Promise<Purchase> => {
    const response = await api.post('/purchases', purchase);
    return response.data;
  },

  update: async (id: string, purchase: Partial<Purchase>): Promise<Purchase> => {
    const response = await api.put(`/purchases/${id}`, purchase);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/purchases/${id}`);
  },
};