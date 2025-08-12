import * as yup from 'yup';

// Common validation schemas
export const emailSchema = yup
  .string()
  .email('Invalid email format')
  .required('Email is required');

export const passwordSchema = yup
  .string()
  .min(8, 'Password must be at least 8 characters')
  .matches(/[a-z]/, 'Password must contain at least one lowercase letter')
  .matches(/[A-Z]/, 'Password must contain at least one uppercase letter')
  .matches(/\d/, 'Password must contain at least one number')
  .required('Password is required');

export const phoneSchema = yup
  .string()
  .matches(/^[+]?[\d\s-()]+$/, 'Invalid phone number format')
  .min(10, 'Phone number must be at least 10 digits')
  .required('Phone number is required');

export const gstinSchema = yup
  .string()
  .matches(/^[0-9]{2}[A-Z]{5}[0-9]{4}[A-Z]{1}[1-9A-Z]{1}Z[0-9A-Z]{1}$/, 'Invalid GSTIN format')
  .length(15, 'GSTIN must be exactly 15 characters');

// Validation utilities
export const isValidEmail = (email: string): boolean => {
  return emailSchema.isValidSync(email);
};

export const isValidPhone = (phone: string): boolean => {
  return phoneSchema.isValidSync(phone);
};

export const isValidGSTIN = (gstin: string): boolean => {
  return gstinSchema.isValidSync(gstin);
};

export const validateFileType = (file: File, allowedTypes: string[]): boolean => {
  return allowedTypes.includes(file.type);
};

export const validateFileSize = (file: File, maxSize: number): boolean => {
  return file.size <= maxSize;
};