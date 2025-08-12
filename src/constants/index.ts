// API Configuration
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000';
export const API_VERSION = 'v1';

// Authentication
export const TOKEN_KEY = 'access_token';
export const REFRESH_TOKEN_KEY = 'refresh_token';
export const TOKEN_EXPIRY_BUFFER = 5 * 60 * 1000; // 5 minutes in milliseconds

// Pagination
export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [5, 10, 25, 50, 100];

// Toast Configuration
export const TOAST_DURATION = 5000;
export const TOAST_POSITION = 'top-right' as const;

// File Upload
export const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10MB
export const ALLOWED_FILE_TYPES = [
  'image/jpeg',
  'image/png',
  'image/gif',
  'application/pdf',
  'text/csv',
  'application/vnd.ms-excel',
  'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
];

// Routes
export const ROUTES = {
  LOGIN: '/login',
  DASHBOARD: '/dashboard',
  USERS: '/admin/users',
  ROLES: '/admin/roles',
  SETTINGS: '/admin/settings',
  PROFILE: '/profile',
  COMPANIES: '/companies',
  CUSTOMERS: '/customers',
  VENDORS: '/vendors',
  PRODUCTS: '/products',
  PURCHASES: '/purchases',
  QUOTATIONS: '/quotations',
  INVOICES: '/invoices',
  REPORTS: '/reports',
} as const;

// Permissions
export const PERMISSIONS = {
  MANAGE_USERS: 'manage_users',
  MANAGE_ROLES: 'manage_roles',
  MANAGE_SETTINGS: 'manage_settings',
  VIEW_LOGS: 'view_logs',
  MANAGE_COMPANIES: 'manage_companies',
  MANAGE_CUSTOMERS: 'manage_customers',
  MANAGE_VENDORS: 'manage_vendors',
  MANAGE_PRODUCTS: 'manage_products',
  MANAGE_PURCHASES: 'manage_purchases',
  MANAGE_QUOTATIONS: 'manage_quotations',
  MANAGE_INVOICES: 'manage_invoices',
  VIEW_REPORTS: 'view_reports',
} as const;

// Status Options
export const USER_STATUS_OPTIONS = [
  { value: 'active', label: 'Active', color: 'success' },
  { value: 'inactive', label: 'Inactive', color: 'default' },
  { value: 'suspended', label: 'Suspended', color: 'error' },
] as const;

// Theme Configuration
export const THEME_CONFIG = {
  SIDEBAR_WIDTH: 280,
  HEADER_HEIGHT: 64,
  BORDER_RADIUS: 12,
  SPACING_UNIT: 8,
} as const;