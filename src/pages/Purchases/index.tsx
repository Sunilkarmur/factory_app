import React, { useState } from 'react';
import {
  Box,
  Typography,
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Grid,
  Chip,
  useTheme,
  Paper,
  Alert,
  Snackbar,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
} from '@mui/material';
import {
  DataGrid,
  GridColDef,
  GridActionsCellItem,
  GridRowParams,
  GridToolbar,
} from '@mui/x-data-grid';
import {
  Add,
  ShoppingCart,
  Edit,
  Delete,
  AttachMoney,
  LocalShipping,
  Inventory,
  Visibility,
  CalendarToday,
  TrendingUp,
} from '@mui/icons-material';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import dayjs, { Dayjs } from 'dayjs';

interface Vendor {
  id: string;
  name: string;
  contactInfo: string;
  purchaseTerms: string;
  address: string;
}

interface Purchase {
  id: string;
  vendorId: string;
  vendor: Vendor;
  productName: string;
  quantity: number;
  purchasePrice: number;
  totalAmount: number;
  date: string;
  createdAt: string;
}

const Purchases: React.FC = () => {
  const theme = useTheme();
  
  // Mock vendors data
  const mockVendors: Vendor[] = [
    {
      id: '1',
      name: 'Steel Suppliers Ltd',
      contactInfo: '+91 9876543210',
      purchaseTerms: '30 days credit, 2% early payment discount',
      address: '123 Industrial Area, Mumbai, Maharashtra 400001'
    },
    {
      id: '2',
      name: 'Raw Materials Co',
      contactInfo: '+91 8765432109',
      purchaseTerms: '15 days credit, advance payment required',
      address: '456 Supply Zone, Delhi 110001'
    },
    {
      id: '3',
      name: 'Metal Industries Pvt Ltd',
      contactInfo: '+91 7654321098',
      purchaseTerms: '45 days credit, bulk discount available',
      address: '789 Metal Park, Bangalore 560001'
    }
  ];

  const [purchases, setPurchases] = useState<Purchase[]>([
    {
      id: '1',
      vendorId: '1',
      vendor: mockVendors[0],
      productName: 'Steel Rods 12mm',
      quantity: 100,
      purchasePrice: 850,
      totalAmount: 85000,
      date: '2024-01-15',
      createdAt: '2024-01-15T00:00:00.000Z'
    },
    {
      id: '2',
      vendorId: '2',
      vendor: mockVendors[1],
      productName: 'Aluminum Sheets',
      quantity: 50,
      purchasePrice: 1200,
      totalAmount: 60000,
      date: '2024-01-14',
      createdAt: '2024-01-14T00:00:00.000Z'
    },
    {
      id: '3',
      vendorId: '3',
      vendor: mockVendors[2],
      productName: 'Copper Wire Bundle',
      quantity: 25,
      purchasePrice: 2500,
      totalAmount: 62500,
      date: '2024-01-13',
      createdAt: '2024-01-13T00:00:00.000Z'
    },
    {
      id: '4',
      vendorId: '1',
      vendor: mockVendors[0],
      productName: 'Industrial Bolts',
      quantity: 200,
      purchasePrice: 45,
      totalAmount: 9000,
      date: '2024-01-12',
      createdAt: '2024-01-12T00:00:00.000Z'
    },
    {
      id: '5',
      vendorId: '2',
      vendor: mockVendors[1],
      productName: 'Metal Pipes 2 inch',
      quantity: 75,
      purchasePrice: 320,
      totalAmount: 24000,
      date: '2024-01-11',
      createdAt: '2024-01-11T00:00:00.000Z'
    }
  ]);
  
  const [open, setOpen] = useState(false);
  const [editingPurchase, setEditingPurchase] = useState<Purchase | null>(null);
  const [viewingPurchase, setViewingPurchase] = useState<Purchase | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });
  const [formData, setFormData] = useState({
    vendorId: '',
    productName: '',
    quantity: '',
    purchasePrice: '',
    date: dayjs() as Dayjs,
  });

  const addPurchase = (purchaseData: any) => {
    const vendor = mockVendors.find(v => v.id === purchaseData.vendorId);
    if (!vendor) return;

    const quantity = parseFloat(purchaseData.quantity);
    const purchasePrice = parseFloat(purchaseData.purchasePrice);
    const totalAmount = quantity * purchasePrice;

    const newPurchase: Purchase = {
      id: Date.now().toString(),
      vendorId: purchaseData.vendorId,
      vendor,
      productName: purchaseData.productName,
      quantity,
      purchasePrice,
      totalAmount,
      date: purchaseData.date.format('YYYY-MM-DD'),
      createdAt: new Date().toISOString(),
    };

    setPurchases(prev => [...prev, newPurchase]);
    setSnackbar({ open: true, message: 'Purchase record added successfully!', severity: 'success' });
  };

  const updatePurchase = (id: string, updates: Partial<Purchase>) => {
    setPurchases(prev => prev.map(purchase => 
      purchase.id === id ? { ...purchase, ...updates } : purchase
    ));
    setSnackbar({ open: true, message: 'Purchase record updated successfully!', severity: 'success' });
  };

  const deletePurchase = (id: string) => {
    setPurchases(prev => prev.filter(purchase => purchase.id !== id));
    setSnackbar({ open: true, message: 'Purchase record deleted successfully!', severity: 'success' });
  };

  const handleOpen = (purchase?: Purchase) => {
    if (purchase) {
      setEditingPurchase(purchase);
      setFormData({
        vendorId: purchase.vendorId,
        productName: purchase.productName,
        quantity: purchase.quantity.toString(),
        purchasePrice: purchase.purchasePrice.toString(),
        date: dayjs(purchase.date),
      });
    } else {
      setEditingPurchase(null);
      setFormData({
        vendorId: '',
        productName: '',
        quantity: '',
        purchasePrice: '',
        date: dayjs(),
      });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingPurchase(null);
  };

  const handleSubmit = () => {
    if (editingPurchase) {
      const vendor = mockVendors.find(v => v.id === formData.vendorId);
      const quantity = parseFloat(formData.quantity);
      const purchasePrice = parseFloat(formData.purchasePrice);
      const totalAmount = quantity * purchasePrice;

      updatePurchase(editingPurchase.id, {
        vendorId: formData.vendorId,
        vendor: vendor!,
        productName: formData.productName,
        quantity,
        purchasePrice,
        totalAmount,
        date: formData.date.format('YYYY-MM-DD'),
      });
    } else {
      addPurchase(formData);
    }
    handleClose();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this purchase record?')) {
      deletePurchase(id);
    }
  };

  const handleView = (purchase: Purchase) => {
    setViewingPurchase(purchase);
    setViewDialogOpen(true);
  };

  // Calculate statistics
  const totalPurchases = purchases.length;
  const totalAmount = purchases.reduce((sum, p) => sum + p.totalAmount, 0);
  const monthlyPurchases = purchases.filter(p => {
    const purchaseDate = new Date(p.date);
    const currentDate = new Date();
    return purchaseDate.getMonth() === currentDate.getMonth() && 
           purchaseDate.getFullYear() === currentDate.getFullYear();
  }).length;
  const uniqueVendors = new Set(purchases.map(p => p.vendorId)).size;

  const columns: GridColDef[] = [
    {
      field: 'id',
      headerName: 'Purchase #',
      width: 120,
      renderCell: (params) => (
        <Typography variant="body2" fontWeight="medium" fontFamily="monospace">
          P-{params.value.slice(-4)}
        </Typography>
      ),
    },
    {
      field: 'vendor',
      headerName: 'Vendor',
      flex: 1,
      minWidth: 200,
      renderCell: (params) => (
        <Box display="flex" alignItems="center">
          <LocalShipping color="primary" sx={{ mr: 1, fontSize: 20 }} />
          <Typography variant="body2" fontWeight="medium">
            {params.value.name}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'productName',
      headerName: 'Product',
      flex: 1,
      minWidth: 200,
      renderCell: (params) => (
        <Box display="flex" alignItems="center">
          <Inventory color="action" sx={{ mr: 1, fontSize: 16 }} />
          <Typography variant="body2" color="text.secondary">
            {params.value}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'quantity',
      headerName: 'Quantity',
      width: 100,
      renderCell: (params) => (
        <Typography variant="body2" fontWeight="medium">
          {params.value}
        </Typography>
      ),
    },
    {
      field: 'purchasePrice',
      headerName: 'Unit Price',
      width: 120,
      renderCell: (params) => (
        <Box display="flex" alignItems="center">
          <AttachMoney color="success" sx={{ mr: 1, fontSize: 16 }} />
          <Typography variant="body2" color="success.main">
            ₹{params.value.toLocaleString()}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'totalAmount',
      headerName: 'Total Amount',
      width: 150,
      renderCell: (params) => (
        <Typography variant="body2" fontWeight="bold" color="success.main">
          ₹{params.value.toLocaleString()}
        </Typography>
      ),
    },
    {
      field: 'date',
      headerName: 'Purchase Date',
      width: 130,
      renderCell: (params) => (
        <Box display="flex" alignItems="center">
          <CalendarToday color="action" sx={{ mr: 1, fontSize: 16 }} />
          <Typography variant="body2" color="text.secondary">
            {new Date(params.value).toLocaleDateString()}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'actions',
      type: 'actions',
      headerName: 'Actions',
      width: 120,
      getActions: (params: GridRowParams) => [
        <GridActionsCellItem
          icon={<Visibility />}
          label="View"
          onClick={() => handleView(params.row)}
          color="info"
        />,
        <GridActionsCellItem
          icon={<Edit />}
          label="Edit"
          onClick={() => handleOpen(params.row)}
          color="primary"
        />,
        <GridActionsCellItem
          icon={<Delete />}
          label="Delete"
          onClick={() => handleDelete(params.row.id)}
          color="error"
        />,
      ],
    },
  ];

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs}>
      <Box>
        {/* Header Section */}
        <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 'bold', color: theme.palette.primary.main, mb: 1 }}>
              Purchase Management
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Track raw material purchases and vendor-wise purchase history
            </Typography>
          </Box>
          <Button
            variant="contained"
            startIcon={<Add />}
            onClick={() => handleOpen()}
            sx={{
              background: 'linear-gradient(135deg, #1976d2 0%, #1565c0 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #1565c0 0%, #0d47a1 100%)',
              },
              px: 3,
              py: 1.5,
            }}
          >
            Add Purchase
          </Button>
        </Box>

        {/* Statistics Cards */}
        <Grid container spacing={3} sx={{ mb: 4 }}>
          <Grid item xs={12} sm={6} md={3}>
            <Paper
              sx={{
                p: 3,
                background: 'linear-gradient(135deg, #1976d215 0%, #1976d225 100%)',
                border: `1px solid ${theme.palette.primary.main}30`,
              }}
            >
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography variant="h4" fontWeight="bold" color="primary.main">
                    {totalPurchases}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Purchases
                  </Typography>
                </Box>
                <ShoppingCart sx={{ fontSize: 40, color: theme.palette.primary.main, opacity: 0.7 }} />
              </Box>
            </Paper>
          </Grid>
          
          <Grid item xs={12} sm={6} md={3}>
            <Paper
              sx={{
                p: 3,
                background: 'linear-gradient(135deg, #4caf5015 0%, #4caf5025 100%)',
                border: `1px solid ${theme.palette.success.main}30`,
              }}
            >
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography variant="h4" fontWeight="bold" color="success.main">
                    ₹{totalAmount.toLocaleString()}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Total Amount
                  </Typography>
                </Box>
                <AttachMoney sx={{ fontSize: 40, color: theme.palette.success.main, opacity: 0.7 }} />
              </Box>
            </Paper>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Paper
              sx={{
                p: 3,
                background: 'linear-gradient(135deg, #ff980015 0%, #ff980025 100%)',
                border: `1px solid ${theme.palette.warning.main}30`,
              }}
            >
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography variant="h4" fontWeight="bold" color="warning.main">
                    {monthlyPurchases}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    This Month
                  </Typography>
                </Box>
                <TrendingUp sx={{ fontSize: 40, color: theme.palette.warning.main, opacity: 0.7 }} />
              </Box>
            </Paper>
          </Grid>

          <Grid item xs={12} sm={6} md={3}>
            <Paper
              sx={{
                p: 3,
                background: 'linear-gradient(135deg, #2196f315 0%, #2196f325 100%)',
                border: `1px solid ${theme.palette.info.main}30`,
              }}
            >
              <Box display="flex" alignItems="center" justifyContent="space-between">
                <Box>
                  <Typography variant="h4" fontWeight="bold" color="info.main">
                    {uniqueVendors}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    Active Vendors
                  </Typography>
                </Box>
                <LocalShipping sx={{ fontSize: 40, color: theme.palette.info.main, opacity: 0.7 }} />
              </Box>
            </Paper>
          </Grid>
        </Grid>

        {/* DataGrid */}
        <Paper sx={{ height: 600, width: '100%' }}>
          <DataGrid
            rows={purchases}
            columns={columns}
            initialState={{
              pagination: {
                paginationModel: { page: 0, pageSize: 10 },
              },
            }}
            pageSizeOptions={[5, 10, 25]}
            checkboxSelection
            disableRowSelectionOnClick
            slots={{ toolbar: GridToolbar }}
            slotProps={{
              toolbar: {
                showQuickFilter: true,
                quickFilterProps: { debounceMs: 500 },
              },
            }}
            sx={{
              border: 'none',
              '& .MuiDataGrid-cell': {
                borderBottom: `1px solid ${theme.palette.divider}`,
              },
              '& .MuiDataGrid-columnHeaders': {
                backgroundColor: theme.palette.grey[50],
                borderBottom: `2px solid ${theme.palette.divider}`,
              },
              '& .MuiDataGrid-row:hover': {
                backgroundColor: theme.palette.action.hover,
              },
            }}
          />
        </Paper>

        {/* Add/Edit Dialog */}
        <Dialog open={open} onClose={handleClose} maxWidth="md" fullWidth>
          <DialogTitle sx={{ pb: 1 }}>
            <Typography variant="h6" component="div">
              {editingPurchase ? 'Edit Purchase Record' : 'Add New Purchase'}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {editingPurchase ? 'Update purchase information' : 'Enter purchase details for raw materials'}
            </Typography>
          </DialogTitle>
          <DialogContent>
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid item xs={12} sm={6}>
                <FormControl fullWidth required>
                  <InputLabel>Vendor</InputLabel>
                  <Select
                    value={formData.vendorId}
                    label="Vendor"
                    onChange={(e) => setFormData({ ...formData, vendorId: e.target.value })}
                  >
                    {mockVendors.map((vendor) => (
                      <MenuItem key={vendor.id} value={vendor.id}>
                        <Box>
                          <Typography variant="body2" fontWeight="medium">
                            {vendor.name}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {vendor.contactInfo}
                          </Typography>
                        </Box>
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Product Name"
                  value={formData.productName}
                  onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
                  required
                  helperText="Enter the raw material or product name"
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="Quantity"
                  type="number"
                  value={formData.quantity}
                  onChange={(e) => setFormData({ ...formData, quantity: e.target.value })}
                  required
                  helperText="Quantity purchased"
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <TextField
                  fullWidth
                  label="Purchase Price"
                  type="number"
                  value={formData.purchasePrice}
                  onChange={(e) => setFormData({ ...formData, purchasePrice: e.target.value })}
                  required
                  helperText="Price per unit in ₹"
                  InputProps={{
                    startAdornment: <Typography sx={{ mr: 1 }}>₹</Typography>,
                  }}
                />
              </Grid>
              <Grid item xs={12} sm={4}>
                <DatePicker
                  label="Purchase Date"
                  value={formData.date}
                  onChange={(newValue) => setFormData({ ...formData, date: newValue || dayjs() })}
                  slotProps={{
                    textField: {
                      fullWidth: true,
                      required: true,
                      helperText: "Date of purchase"
                    }
                  }}
                />
              </Grid>
              {formData.quantity && formData.purchasePrice && (
                <Grid item xs={12}>
                  <Paper sx={{ p: 2, backgroundColor: theme.palette.grey[50] }}>
                    <Typography variant="h6" color="primary">
                      Total Amount: ₹{(parseFloat(formData.quantity || '0') * parseFloat(formData.purchasePrice || '0')).toLocaleString()}
                    </Typography>
                  </Paper>
                </Grid>
              )}
            </Grid>
          </DialogContent>
          <DialogActions sx={{ px: 3, pb: 3 }}>
            <Button onClick={handleClose} color="inherit">
              Cancel
            </Button>
            <Button
              onClick={handleSubmit}
              variant="contained"
              disabled={!formData.vendorId || !formData.productName || !formData.quantity || !formData.purchasePrice}
              sx={{
                background: 'linear-gradient(135deg, #1976d2 0%, #1565c0 100%)',
                '&:hover': {
                  background: 'linear-gradient(135deg, #1565c0 0%, #0d47a1 100%)',
                },
              }}
            >
              {editingPurchase ? 'Update Purchase' : 'Add Purchase'}
            </Button>
          </DialogActions>
        </Dialog>

        {/* View Dialog */}
        <Dialog open={viewDialogOpen} onClose={() => setViewDialogOpen(false)} maxWidth="sm" fullWidth>
          <DialogTitle>
            <Typography variant="h6" component="div">
              Purchase Details
            </Typography>
          </DialogTitle>
          <DialogContent>
            {viewingPurchase && (
              <Box sx={{ pt: 2 }}>
                <Grid container spacing={3}>
                  <Grid item xs={12}>
                    <Box display="flex" alignItems="center" sx={{ mb: 2 }}>
                      <ShoppingCart color="primary" sx={{ mr: 2, fontSize: 32 }} />
                      <Box>
                        <Typography variant="h6" fontWeight="bold">
                          {viewingPurchase.productName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary" fontFamily="monospace">
                          P-{viewingPurchase.id.slice(-4)}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Box display="flex" alignItems="center" sx={{ mb: 2 }}>
                      <LocalShipping color="action" sx={{ mr: 2 }} />
                      <Box>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          Vendor
                        </Typography>
                        <Typography variant="body1" fontWeight="medium">
                          {viewingPurchase.vendor.name}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          {viewingPurchase.vendor.contactInfo}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Box display="flex" alignItems="center" sx={{ mb: 2 }}>
                      <Inventory color="action" sx={{ mr: 2 }} />
                      <Box>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          Quantity
                        </Typography>
                        <Typography variant="body1" fontWeight="medium">
                          {viewingPurchase.quantity}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Box display="flex" alignItems="center" sx={{ mb: 2 }}>
                      <AttachMoney color="success" sx={{ mr: 2 }} />
                      <Box>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          Unit Price
                        </Typography>
                        <Typography variant="body1" fontWeight="medium" color="success.main">
                          ₹{viewingPurchase.purchasePrice.toLocaleString()}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Box display="flex" alignItems="center" sx={{ mb: 2 }}>
                      <CalendarToday color="action" sx={{ mr: 2 }} />
                      <Box>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          Purchase Date
                        </Typography>
                        <Typography variant="body1">
                          {new Date(viewingPurchase.date).toLocaleDateString('en-IN', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>

                  <Grid item xs={12} sm={6}>
                    <Box display="flex" alignItems="center" sx={{ mb: 2 }}>
                      <Box>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          Total Amount
                        </Typography>
                        <Typography variant="h6" fontWeight="bold" color="success.main">
                          ₹{viewingPurchase.totalAmount.toLocaleString()}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>

                  <Grid item xs={12}>
                    <Typography variant="body2" color="text.secondary">
                      Created on: {new Date(viewingPurchase.createdAt).toLocaleDateString('en-IN', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </Typography>
                  </Grid>
                </Grid>
              </Box>
            )}
          </DialogContent>
          <DialogActions>
            <Button onClick={() => setViewDialogOpen(false)}>Close</Button>
            <Button
              onClick={() => {
                setViewDialogOpen(false);
                if (viewingPurchase) handleOpen(viewingPurchase);
              }}
              variant="contained"
              startIcon={<Edit />}
            >
              Edit Purchase
            </Button>
          </DialogActions>
        </Dialog>

        {/* Snackbar for notifications */}
        <Snackbar
          open={snackbar.open}
          autoHideDuration={4000}
          onClose={() => setSnackbar({ ...snackbar, open: false })}
        >
          <Alert
            onClose={() => setSnackbar({ ...snackbar, open: false })}
            severity={snackbar.severity}
            sx={{ width: '100%' }}
          >
            {snackbar.message}
          </Alert>
        </Snackbar>
      </Box>
    </LocalizationProvider>
  );
};

export default Purchases;