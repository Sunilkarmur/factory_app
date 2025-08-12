import api from '../utils/api';
import { Company } from '../types';

export const companyService = {
  getAll: async (): Promise<Company[]> => {
    const response = await api.get('/companies/');
    return response.data;
  },

  getById: async (id: string): Promise<Company> => {
    const response = await api.get(`/companies/${id}`);
    return response.data;
  },

  create: async (company: Omit<Company, 'id' | 'created_at' | 'updated_at'>): Promise<Company> => {
    const response = await api.post('/companies', company);
    return response.data;
  },

  update: async (id: string, company: Partial<Company>): Promise<Company> => {
    const response = await api.put(`/companies/${id}`, company);
    return response.data;
  },

  delete: async (id: string): Promise<void> => {
    await api.delete(`/companies/${id}`);
  },
};