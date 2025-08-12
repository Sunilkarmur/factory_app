import { baseApi, ApiResponse } from 'store/api/baseApi';
import { User } from 'store/slices/authSlice';

export interface LoginRequest {
  email: string;
  password: string;
  remember?: boolean;
}

export interface LoginResponse extends ApiResponse<{
  access_token: string;
  refresh_token: string;
  user: User;
  expires_in: number;
}> {}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

export const authApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    login: builder.mutation<LoginResponse['data'], LoginRequest>({
      query: (credentials) => {
        const formData = new FormData();
        formData.append('username', credentials.email);
        formData.append('password', credentials.password);
        if (credentials.remember) {
          formData.append('remember', 'true');
        }
        return {
        url: '/auth/login',
        method: 'POST',
        body: formData, 
      }
      },
      invalidatesTags: ['Auth'],
    }),
    register: builder.mutation<LoginResponse['data'], RegisterRequest>({
      query: (userData) => ({
        url: '/auth/register',
        method: 'POST',
        body: userData,
      }),
    }),
    logout: builder.mutation<void, void>({
      query: () => ({
        url: '/auth/logout',
        method: 'POST',
      }),
      invalidatesTags: ['Auth'],
    }),
    refreshToken: builder.mutation<LoginResponse['data'], void>({
      query: () => ({
        url: '/auth/refresh',
        method: 'POST',
      }),
    }),
    getProfile: builder.query<User, void>({
      query: () => '/auth/profile',
      providesTags: ['Auth'],
    }),
    updateProfile: builder.mutation<User, Partial<User>>({
      query: (updates) => ({
        url: '/auth/profile',
        method: 'PUT',
        body: updates,
      }),
      invalidatesTags: ['Auth'],
    }),
    changePassword: builder.mutation<void, { current_password: string; new_password: string; new_password_confirmation: string }>({
      query: (passwords) => ({
        url: '/auth/change-password',
        method: 'POST',
        body: passwords,
      }),
    }),
  }),
});

export const {
  useLoginMutation,
  useRegisterMutation,
  useLogoutMutation,
  useRefreshTokenMutation,
  useGetProfileQuery,
  useUpdateProfileMutation,
  useChangePasswordMutation,
} = authApi;