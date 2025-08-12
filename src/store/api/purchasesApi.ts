import { baseApi } from '../baseApi';
import { Purchase } from '../../types';

export const purchasesApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getPurchases: builder.query<Purchase[], void>({
      query: () => '/purchases',
      providesTags: ['Purchase'],
    }),
    getPurchase: builder.query<Purchase, string>({
      query: (id) => `/purchases/${id}`,
      providesTags: (result, error, id) => [{ type: 'Purchase', id }],
    }),
    createPurchase: builder.mutation<Purchase, Omit<Purchase, 'id' | 'total_amount' | 'created_at' | 'updated_at' | 'vendor'>>({
      query: (purchase) => ({
        url: '/purchases',
        method: 'POST',
        body: purchase,
      }),
      invalidatesTags: ['Purchase'],
    }),
    updatePurchase: builder.mutation<Purchase, { id: string; purchase: Partial<Purchase> }>({
      query: ({ id, purchase }) => ({
        url: `/purchases/${id}`,
        method: 'PUT',
        body: purchase,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Purchase', id }],
    }),
    deletePurchase: builder.mutation<void, string>({
      query: (id) => ({
        url: `/purchases/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Purchase'],
    }),
  }),
});

export const {
  useGetPurchasesQuery,
  useGetPurchaseQuery,
  useCreatePurchaseMutation,
  useUpdatePurchaseMutation,
  useDeletePurchaseMutation,
} = purchasesApi;