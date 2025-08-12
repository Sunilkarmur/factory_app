import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { purchaseService } from '../services/purchaseService';
import { Purchase } from '../types';
import toast from 'react-hot-toast';

export const usePurchases = () => {
  return useQuery({
    queryKey: ['purchases'],
    queryFn: purchaseService.getAll,
  });
};

export const usePurchase = (id: string) => {
  return useQuery({
    queryKey: ['purchases', id],
    queryFn: () => purchaseService.getById(id),
    enabled: !!id,
  });
};

export const useCreatePurchase = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: (purchase: Omit<Purchase, 'id' | 'total_amount' | 'created_at' | 'updated_at' | 'vendor'>) =>
      purchaseService.create(purchase),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['purchases'] });
      toast.success('Purchase created successfully');
    },
    onError: () => {
      toast.error('Failed to create purchase');
    },
  });
};

export const useUpdatePurchase = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: ({ id, purchase }: { id: string; purchase: Partial<Purchase> }) =>
      purchaseService.update(id, purchase),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['purchases'] });
      toast.success('Purchase updated successfully');
    },
    onError: () => {
      toast.error('Failed to update purchase');
    },
  });
};

export const useDeletePurchase = () => {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: purchaseService.delete,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['purchases'] });
      toast.success('Purchase deleted successfully');
    },
    onError: () => {
      toast.error('Failed to delete purchase');
    },
  });
};