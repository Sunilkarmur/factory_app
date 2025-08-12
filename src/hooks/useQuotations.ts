import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { quotationService } from '../services/quotationService';
import { Quotation } from '../types';
import toast from 'react-hot-toast';

export const useQuotations = () => {
  return useQuery({
    queryKey: ['quotations'],
    queryFn: quotationService.getAll,
  });
};

export const useQuotation = (id: string) => {
  return useQuery({
    queryKey: ['quotations', id],
    queryFn: () => quotationService.getById(id),
    enabled: !!id,
  });
};

export const useCreateQuotation = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (quotation: Omit<Quotation, 'id' | 'quotation_number' | 'created_at' | 'updated_at'>) =>
      quotationService.create(quotation),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quotations'] });
      toast.success('Quotation created successfully');
    },
    onError: () => {
      toast.error('Failed to create quotation');
    },
  });
};

export const useUpdateQuotation = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, quotation }: { id: string; quotation: Partial<Quotation> }) =>
      quotationService.update(id, quotation),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quotations'] });
      toast.success('Quotation updated successfully');
    },
    onError: () => {
      toast.error('Failed to update quotation');
    },
  });
};

export const useDeleteQuotation = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: quotationService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['quotations'] });
      toast.success('Quotation deleted successfully');
    },
    onError: () => {
      toast.error('Failed to delete quotation');
    },
  });
};