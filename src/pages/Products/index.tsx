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
  Inventory,
  Edit,
  Delete,
  AttachMoney,
  Code,
  Category,
  Visibility,
  Description,
} from '@mui/icons-material';

type UnitType = 'set' | 'number' | 'pieces' | 'ring' | 'kg' | 'liter' | 'meter' | 'feet' | 'box' | 'pack' | 'roll';

interface Product {
  id: string;
  name: string;
  code: string;
  unitPrice: number;
  description?: string;
  unitType: UnitType;
  defaultGstRate?: number;
  createdAt: string;
}

const Products: React.FC = () => {
  const theme = useTheme();
  
  const unitTypes = [
    { value: 'set' as UnitType, label: 'Set', description: 'A group of items sold together' },
    { value: 'number' as UnitType, label: 'Number', description: 'A numerical count (generic)' },
    { value: 'pieces' as UnitType, label: 'Pieces', description: 'Individual items' },
    { value: 'ring' as UnitType, label: 'Ring', description: 'Circular items' },
    { value: 'kg' as UnitType, label: 'Kg', description: 'Weight in kilograms' },
    { value: 'liter' as UnitType, label: 'Liter', description: 'Liquid measurement' },
    { value: 'meter' as UnitType, label: 'Meter', description: 'Length-based items' },
    { value: 'feet' as UnitType, label: 'Feet', description: 'Imperial length measurement' },
    { value: 'box' as UnitType, label: 'Box', description: 'Packaged in boxes' },
    { value: 'pack' as UnitType, label: 'Pack', description: 'Items sold in a pack' },
    { value: 'roll' as UnitType, label: 'Roll', description: 'Rolled items like wires, fabric, sheets' },
  ];

  const gstRates = [12, 18, 28];
  
  const [products, setProducts] = useState<Product[]>([
    {
      id: '1',
      name: 'Steel Rod 12mm',
      code: 'SR-12MM-001',
      unitPrice: 850,
      description: 'High quality steel rod for construction',
      unitType: 'pieces',
      defaultGstRate: 18,
      createdAt: '2024-01-01T00:00:00.000Z'
    },
    {
      id: '2',
      name: 'Aluminum Sheet 4x8',
      code: 'AS-4X8-002',
      unitPrice: 1200,
      description: 'Premium aluminum sheet for industrial use',
      unitType: 'pieces',
      defaultGstRate: 18,
      createdAt: '2024-01-02T00:00:00.000Z'
    },
    {
      id: '3',
      name: 'Copper Wire Bundle',
      code: 'CW-BUNDLE-003',
      unitPrice: 2500,
      description: 'Electrical grade copper wire',
      unitType: 'roll',
      defaultGstRate: 12,
      createdAt: '2024-01-03T00:00:00.000Z'
    },
    {
      id: '4',
      name: 'Industrial Bolts Set',
      code: 'IB-SET-004',
      unitPrice: 450,
      description: 'Complete set of industrial grade bolts',
      unitType: 'set',
      defaultGstRate: 18,
      createdAt: '2024-01-04T00:00:00.000Z'
    },
    {
      id: '5',
      name: 'Metal Pipe 2 inch',
      code: 'MP-2IN-005',
      unitPrice: 320,
      description: 'Galvanized metal pipe',
      unitType: 'meter',
      defaultGstRate: 18,
      createdAt: '2024-01-05T00:00:00.000Z'
    }
  ]);
  
  const [open, setOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [viewingProduct, setViewingProduct] = useState<Product | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });
  const [formData, setFormData] = useState({
    name: '',
    code: '',
    unitPrice: '',
    description: '',
    unitType: 'pieces' as UnitType,
    defaultGstRate: 18,
  });

  const addProduct = (productData: Omit<Product, 'id' | 'createdAt'>) => {
    const newProduct: Product = {
      ...productData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setProducts(prev => [...prev, newProduct]);
    setSnackbar({ open: true, message: 'Product added successfully!', severity: 'success' });
  };

  const updateProduct = (id: string, updates: Partial<Product>) => {
    setProducts(prev => prev.map(product => 
      product.id === id ? { ...product, ...updates } : product
    ));
    setSnackbar({ open: true, message: 'Product updated successfully!', severity: 'success' });
  };

  const deleteProduct = (id: string) => {
    setProducts(prev => prev.filter(product => product.id !== id));
    setSnackbar({ open: true, message: 'Product deleted successfully!', severity: 'success' });
  };

  const handleOpen = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        code: product.code,
        unitPrice: product.unitPrice.toString(),
        description: product.description || '',
        unitType: product.unitType,
        defaultGstRate: product.defaultGstRate || 18,
      });
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        code: '',
        unitPrice: '',
        description: '',
        unitType: 'pieces',
        defaultGstRate: 18,
      });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingProduct(null);
  };

  const handleSubmit = () => {
    const productData = {
      ...formData,
      unitPrice: parseFloat(formData.unitPrice),
    };

    if (editingProduct) {
      updateProduct(editingProduct.id, productData);
    } else {
      addProduct(productData);
    }
    handleClose();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this product?')) {
      deleteProduct(id);
    }
  };

  const handleView = (product: Product) => {
    setViewingProduct(product);
    setViewDialogOpen(true);
  };

  const getUnitLabel = (unitType: UnitType) => {
    return unitTypes.find(unit => unit.value === unitType)?.label || unitType;
  };

  const columns: GridColDef[] = [
    {
      field: 'name',
      headerName: 'Product Name',
      flex: 1,
      minWidth: 200,
      renderCell: (params) => (
        <Box display="flex" alignItems="center">
          <Inventory color="primary" sx={{ mr: 1, fontSize: 20 }} />
          <Typography variant="body2" fontWeight="medium">
            {params.value}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'code',
      headerName: 'Product Code',
      width: 150,
      renderCell: (params) => (
        <Box display="flex" alignItems="center">
          <Code color="action" sx={{ mr: 1, fontSize: 16 }} />
          <Typography variant="body2" color="text.secondary" fontFamily="monospace">
            {params.value}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'unitPrice',
      headerName: 'Unit Price',
      width: 120,
      renderCell: (params) => (
        <Box display="flex" alignItems="center">
          <AttachMoney color="success" sx={{ mr: 1, fontSize: 16 }} />
          <Typography variant="body2" fontWeight="medium" color="success.main">
            ₹{params.value.toLocaleString()}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'unitType',
      headerName: 'Unit',
      width: 100,
      renderCell: (params) => (
        <Chip
          label={getUnitLabel(params.value)}
          color="secondary"
          variant="outlined"
          size="small"
        />
      ),
    },
    {
      field: 'defaultGstRate',
      headerName: 'GST Rate',
      width: 100,
      renderCell: (params) => (
        <Chip
          label={`${params.value}%`}
          color="warning"
          variant="outlined"
          size="small"
        />
      ),
    },
    {
      field: 'description',
      headerName: 'Description',
      flex: 1,
      minWidth: 200,
      renderCell: (params) => (
        <Typography variant="body2" color="text.secondary" noWrap>
          {params.value || 'No description'}
        </Typography>
      ),
    },
    {
      field: 'createdAt',
      headerName: 'Created',
      width: 120,
      renderCell: (params) => (
        <Typography variant="body2" color="text.secondary">
          {new Date(params.value).toLocaleDateString()}
        </Typography>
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
    <Box>
      {/* Header Section */}
      <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 'bold', color: theme.palette.primary.main, mb: 1 }}>
            Product Management
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage your product inventory for quotations and invoices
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
          Add Product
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
                  {products.length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Products
                </Typography>
              </Box>
              <Inventory sx={{ fontSize: 40, color: theme.palette.primary.main, opacity: 0.7 }} />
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
                  ₹{Math.round(products.reduce((sum, p) => sum + p.unitPrice, 0) / products.length).toLocaleString()}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Avg. Price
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
                  {new Set(products.map(p => p.unitType)).size}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Unit Types
                </Typography>
              </Box>
              <Category sx={{ fontSize: 40, color: theme.palette.warning.main, opacity: 0.7 }} />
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
                  {products.filter(p => new Date(p.createdAt).getMonth() === new Date().getMonth()).length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Added This Month
                </Typography>
              </Box>
              <Add sx={{ fontSize: 40, color: theme.palette.info.main, opacity: 0.7 }} />
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* DataGrid */}
      <Paper sx={{ height: 600, width: '100%' }}>
        <DataGrid
          rows={products}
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
            {editingProduct ? 'Edit Product' : 'Add New Product'}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {editingProduct ? 'Update product information' : 'Enter product details for inventory management'}
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Product Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                helperText="Enter the product name"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Product Code/SKU"
                value={formData.code}
                onChange={(e) => setFormData({ ...formData, code: e.target.value.toUpperCase() })}
                required
                helperText="Unique product identifier"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Unit Price"
                type="number"
                value={formData.unitPrice}
                onChange={(e) => setFormData({ ...formData, unitPrice: e.target.value })}
                required
                helperText="Price per unit in ₹"
                InputProps={{
                  startAdornment: <Typography sx={{ mr: 1 }}>₹</Typography>,
                }}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth required>
                <InputLabel>Unit Type</InputLabel>
                <Select
                  value={formData.unitType}
                  label="Unit Type"
                  onChange={(e) => setFormData({ ...formData, unitType: e.target.value as UnitType })}
                >
                  {unitTypes.map((unit) => (
                    <MenuItem key={unit.value} value={unit.value}>
                      <Box>
                        <Typography variant="body2" fontWeight="medium">
                          {unit.label}
                        </Typography>
                        <Typography variant="caption" color="text.secondary">
                          {unit.description}
                        </Typography>
                      </Box>
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth>
                <InputLabel>Default GST Rate</InputLabel>
                <Select
                  value={formData.defaultGstRate}
                  label="Default GST Rate"
                  onChange={(e) => setFormData({ ...formData, defaultGstRate: e.target.value as number })}
                >
                  {gstRates.map((rate) => (
                    <MenuItem key={rate} value={rate}>
                      {rate}%
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Description (Optional)"
                multiline
                rows={3}
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                helperText="Product description or specifications"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 3 }}>
          <Button onClick={handleClose} color="inherit">
            Cancel
          </Button>
          <Button
            onClick={handleSubmit}
            variant="contained"
            disabled={!formData.name || !formData.code || !formData.unitPrice}
            sx={{
              background: 'linear-gradient(135deg, #1976d2 0%, #1565c0 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #1565c0 0%, #0d47a1 100%)',
              },
            }}
          >
            {editingProduct ? 'Update Product' : 'Add Product'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* View Dialog */}
      <Dialog open={viewDialogOpen} onClose={() => setViewDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Typography variant="h6" component="div">
            Product Details
          </Typography>
        </DialogTitle>
        <DialogContent>
          {viewingProduct && (
            <Box sx={{ pt: 2 }}>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Box display="flex" alignItems="center" sx={{ mb: 2 }}>
                    <Inventory color="primary" sx={{ mr: 2, fontSize: 32 }} />
                    <Box>
                      <Typography variant="h6" fontWeight="bold">
                        {viewingProduct.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" fontFamily="monospace">
                        {viewingProduct.code}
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
                      <Typography variant="h6" fontWeight="bold" color="success.main">
                        ₹{viewingProduct.unitPrice.toLocaleString()}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Box display="flex" alignItems="center" sx={{ mb: 2 }}>
                    <Category color="action" sx={{ mr: 2 }} />
                    <Box>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Unit Type
                      </Typography>
                      <Chip
                        label={getUnitLabel(viewingProduct.unitType)}
                        color="secondary"
                        variant="outlined"
                      />
                    </Box>
                  </Box>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Box display="flex" alignItems="center" sx={{ mb: 2 }}>
                    <Box>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Default GST Rate
                      </Typography>
                      <Chip
                        label={`${viewingProduct.defaultGstRate}%`}
                        color="warning"
                        variant="outlined"
                      />
                    </Box>
                  </Box>
                </Grid>

                {viewingProduct.description && (
                  <Grid item xs={12}>
                    <Box display="flex" alignItems="flex-start" sx={{ mb: 2 }}>
                      <Description color="action" sx={{ mr: 2, mt: 0.5 }} />
                      <Box>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          Description
                        </Typography>
                        <Typography variant="body1">
                          {viewingProduct.description}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                )}

                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary">
                    Created on: {new Date(viewingProduct.createdAt).toLocaleDateString('en-IN', {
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
              if (viewingProduct) handleOpen(viewingProduct);
            }}
            variant="contained"
            startIcon={<Edit />}
          >
            Edit Product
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
  );
};

export default Products;