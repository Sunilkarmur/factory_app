import { createApi, fetchBaseQuery, BaseQueryFn, FetchArgs, FetchBaseQueryError } from '@reduxjs/toolkit/query/react';
import { RootState } from 'store';
import { logout, setCredentials } from 'store/slices/authSlice';
import { addToast } from 'store/slices/uiSlice';
import { API_BASE_URL } from 'constants';
import Cookies from 'js-cookie';

// Base response interface for consistent API responses
export interface ApiResponse<T = any> {
  success: boolean;
  data: T;
  message?: string;
  errors?: Record<string, string[]>;
  meta?: {
    total?: number;
    page?: number;
    limit?: number;
    pages?: number;
  };
}

// Error response interface
export interface ApiError {
  success: false;
  message: string;
  errors?: Record<string, string[]>;
  code?: string;
}

// Base query configuration
const baseQuery = fetchBaseQuery({
  baseUrl: 'http://localhost:8000/',
  credentials: 'include',
  prepareHeaders: (headers, { getState }) => {
    const token = (getState() as RootState).auth.token || Cookies.get('access_token');
    
    if (token) {
      headers.set('authorization', `Bearer ${token}`);
    }
    
    // headers.set('Content-Type', 'application/json');
    // headers.set('Accept', 'application/json');
    return headers;
  },
});

// Enhanced base query with token refresh and error handling
const baseQueryWithReauth: BaseQueryFn<
  string | FetchArgs,
  unknown,
  FetchBaseQueryError
> = async (args, api, extraOptions) => {
  let result = await baseQuery(args, api, extraOptions);

  // Handle 401 Unauthorized - attempt token refresh
  if (result.error && result.error.status === 401) {
    console.log('Token expired, attempting refresh...');
    
    const refreshResult = await baseQuery(
      {
        url: '/auth/refresh',
        method: 'POST',
      },
      api,
      extraOptions
    );

    if (refreshResult.data) {
      const { access_token, user } = refreshResult.data as any;
      
      // Store the new token
      api.dispatch(setCredentials({ token: access_token, user }));
      Cookies.set('access_token', access_token, { expires: 1 });
      
      // Retry the original query
      result = await baseQuery(args, api, extraOptions);
    } else {
      // Refresh failed, logout user
      console.log('Token refresh failed, logging out...');
      api.dispatch(logout());
      api.dispatch(addToast({
        type: 'error',
        title: 'Session Expired',
        message: 'Please log in again',
      }));
    }
  }

  // Handle other errors
  if (result.error) {
    const error = result.error as any;
    
    // Handle network errors
    if (error.status === 'FETCH_ERROR') {
      api.dispatch(addToast({
        type: 'error',
        title: 'Network Error',
        message: 'Unable to connect to server',
      }));
    }
    
    // Handle server errors
    if (error.status >= 500) {
      api.dispatch(addToast({
        type: 'error',
        title: 'Server Error',
        message: 'Something went wrong on our end',
      }));
    }
  }

  return result;
};

// Base API slice with common configuration
export const baseApi = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  tagTypes: [
    'Auth', 
    'User', 
    'Role', 
    'Permission',
    'Company', 
    'Customer', 
    'Vendor', 
    'Product', 
    'Purchase',
    'Quotation',
    'Invoice',
    'ActivityLog',
    'Settings'
  ],
  endpoints: () => ({}),
});

// Base client wrapper for consistent response handling
export class BaseClient {
  static handleResponse<T>(response: any): T {
    if (response.success === false) {
      throw new Error(response.message || 'An error occurred');
    }
    return response.data || response;
  }

  static handleError(error: any): never {
    if (error.data?.message) {
      throw new Error(error.data.message);
    }
    if (error.message) {
      throw new Error(error.message);
    }
    throw new Error('An unexpected error occurred');
  }
}