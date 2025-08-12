interface Company {
  id: string;
  name: string;
  address: string;
  gstin: string;
  email: string;
  contactNumber: string;
  bankDetails?: string;
  createdAt: string;
}


export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  gstin?: string;
  address: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface Vendor {
  id: string;
  name: string;
  contact_info: string;
  purchase_terms?: string;
  address: string;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface Product {
  id: string;
  name: string;
  code: string;
  unit_price: number;
  description?: string;
  unit_type: string;
  default_gst_rate?: number;
  created_at: string;
  updated_at: string;
}

export interface QuotationItem {
  id: string;
  product_id: string;
  product: Product;
  quantity: number;
  unit_price: number;
  subtotal: number;
}

export interface Quotation {
  id: string;
  company_id: string;
  company: Company;
  customer_id: string;
  customer: Customer;
  quotation_number: string;
  items: QuotationItem[];
  gst_rate: number;
  subtotal: number;
  gst_amount: number;
  total: number;
  status: 'draft' | 'sent' | 'accepted' | 'rejected';
  created_at: string;
  updated_at: string;
}

export interface Invoice {
  id: string;
  quotation_id?: string;
  company_id: string;
  company: Company;
  customer_id: string;
  customer: Customer;
  invoice_number: string;
  invoice_type: 'performa' | 'tax' | 'export';
  items: QuotationItem[];
  gst_rate: number;
  subtotal: number;
  gst_amount: number;
  total: number;
  status: 'draft' | 'finalized' | 'sent';
  terms_conditions?: string;
  created_at: string;
  updated_at: string;
}

export interface Purchase {
  id: string;
  vendor_id: string;
  vendor: Vendor;
  product_name: string;
  quantity: number;
  purchase_price: number;
  total_amount: number;
  date: string;
  created_at: string;
  updated_at: string;
}

export const UNIT_TYPES = [
  { value: 'set', label: 'Set - A group of items sold together' },
  { value: 'number', label: 'Number - A numerical count (generic)' },
  { value: 'pieces', label: 'Pieces - Individual items' },
  { value: 'ring', label: 'Ring - Circular items' },
  { value: 'kg', label: 'KG - Weight in kilograms' },
  { value: 'liter', label: 'Liter - Liquid measurement' },
  { value: 'meter', label: 'Meter - Length-based items' },
  { value: 'feet', label: 'Feet - Imperial length measurement' },
  { value: 'box', label: 'Box - Packaged in boxes' },
  { value: 'pack', label: 'Pack - Items sold in a pack' },
  { value: 'roll', label: 'Roll - Rolled items like wires, fabric, sheets' },
];

export const GST_RATES = [12, 18, 28];