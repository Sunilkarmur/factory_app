import { baseApi } from '../baseApi';
import { Vendor } from '../../types';

export const vendorsApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getVendors: builder.query<Vendor[], void>({
      query: () => '/vendors',
      providesTags: ['Vendor'],
    }),
    getVendor: builder.query<Vendor, string>({
      query: (id) => `/vendors/${id}`,
      providesTags: (result, error, id) => [{ type: 'Vendor', id }],
    }),
    createVendor: builder.mutation<Vendor, Omit<Vendor, 'id' | 'created_at' | 'updated_at'>>({
      query: (vendor) => ({
        url: '/vendors',
        method: 'POST',
        body: vendor,
      }),
      invalidatesTags: ['Vendor'],
    }),
    updateVendor: builder.mutation<Vendor, { id: string; vendor: Partial<Vendor> }>({
      query: ({ id, vendor }) => ({
        url: `/vendors/${id}`,
        method: 'PUT',
        body: vendor,
      }),
      invalidatesTags: (result, error, { id }) => [{ type: 'Vendor', id }],
    }),
    deleteVendor: builder.mutation<void, string>({
      query: (id) => ({
        url: `/vendors/${id}`,
        method: 'DELETE',
      }),
      invalidatesTags: ['Vendor'],
    }),
  }),
});

export const {
  useGetVendorsQuery,
  useGetVendorQuery,
  useCreateVendorMutation,
  useUpdateVendorMutation,
  useDeleteVendorMutation,
} = vendorsApi;