import api from '../utils/api';
import { Quotation } from '../types';

export const quotationService = {
  getAll: async (): Promise<Quotation[]> => {
    const response = await api.get('/quotations');
    return response.data;
  },

  getById: async (id: string): Promise<Quotation> => {
    const response = await api.get(`/quotations/${id}`);
    return response.data;
  },

  create: async (quotation: Omit<Quotation, 'id' | 'quotation_number' | 'created_at' | 'updated_at'>): Promise<Quotation> => {
    const response = await api.post('/quotations', quotation);
    return response.data;
  },

  update: async (id: string, quotation: Partial<Quotation>): Promise<Quotation> => {
    const response = await api.put(`/quotations/${id}`, quotation);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/quotations/${id}`);
  },

  generatePDF: async (id: string): Promise<Blob> => {
    const response = await api.get(`/quotations/${id}/pdf`, {
      responseType: 'blob'
    });
    return response.data;
  },
};