import { BrowserRouter, Routes, Route, Outlet, Navigate } from "react-router-dom";
import LoginPage from 'components/auth/LoginPage';
import ProtectedRoute from 'components/auth/ProtectedRoute';
import Dashboard from 'pages/Dashboard';
import CompaniesPage from 'pages/Companies';
import CustomersPage from 'pages/Customers';
import VendorsPage from 'pages/Vendors';
import ProductsPage from 'pages/Products';
import PurchasesPage from 'pages/Purchases';
import Quotations from 'pages/Quotations';
import AdminLayout from 'components/layout/AdminLayout';
import UsersPage from 'pages/admin/Users';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<ProtectedRoute><AdminLayout /></ProtectedRoute>}>
          <Route index element={<Navigate to="/dashboard" replace />} />
          <Route path="dashboard" element={<Dashboard />} />
          <Route path="companies" element={<CompaniesPage />} />
          <Route path="customers" element={<CustomersPage />} />
          <Route path="vendors" element={<VendorsPage />} />
          <Route path="products" element={<ProductsPage />} />
          <Route path="purchases" element={<PurchasesPage />} />
          <Route path="quotations" element={<Quotations />} />
          <Route path="invoices" element={<div style={{ padding: '32px', textAlign: 'center', color: '#666' }}>Invoices module - Under development</div>} />
          <Route path="admin/users" element={<ProtectedRoute requiredPermissions={['manage_users']}><UsersPage /></ProtectedRoute>} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;