
// Mock data interfaces
export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  gstin?: string;
  address: string;
}

export interface Company {
  id: string;
  name: string;
  address: string;
  gstin: string;
  email: string;
  contactNumber: string;
}

export interface Product {
  id: string;
  name: string;
  code: string;
  unitPrice: number;
  unitType: string;
}

export interface QuotationItem {
  productId: string;
  product: Product;
  quantity: number;
  price: number;
  subtotal: number;
}

export interface Quotation {
  id: string;
  customerId: string;
  customer: Customer;
  companyId: string;
  company: Company;
  items: QuotationItem[];
  gstRate: number;
  subtotal: number;
  gstAmount: number;
  total: number;
  status: 'draft' | 'sent' | 'accepted' | 'rejected';
  createdAt: string;
  updatedAt: string;
}