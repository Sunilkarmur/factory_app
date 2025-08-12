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
  LocalShipping,
  Edit,
  Delete,
  Phone,
  LocationOn,
  Business,
  Visibility,
  Description,
} from '@mui/icons-material';

interface Vendor {
  id: string;
  name: string;
  contactInfo: string;
  purchaseTerms: string;
  address: string;
  notes?: string;
  createdAt: string;
}

const Vendors: React.FC = () => {
  const theme = useTheme();
  
  const [vendors, setVendors] = useState<Vendor[]>([
    {
      id: '1',
      name: 'Steel Suppliers Ltd',
      contactInfo: '+91 9876543210',
      purchaseTerms: '30 days credit, 2% early payment discount',
      address: '123 Industrial Area, Mumbai, Maharashtra 400001',
      notes: 'Reliable supplier for steel products',
      createdAt: '2024-01-01T00:00:00.000Z'
    },
    {
      id: '2',
      name: 'Raw Materials Co',
      contactInfo: '+91 8765432109',
      purchaseTerms: '15 days credit, advance payment required',
      address: '456 Supply Zone, Delhi 110001',
      notes: 'Good quality raw materials',
      createdAt: '2024-01-02T00:00:00.000Z'
    },
    {
      id: '3',
      name: 'Metal Industries Pvt Ltd',
      contactInfo: '+91 7654321098',
      purchaseTerms: '45 days credit, bulk discount available',
      address: '789 Metal Park, Bangalore 560001',
      notes: 'Specialized in metal components',
      createdAt: '2024-01-03T00:00:00.000Z'
    }
  ]);
  
  const [open, setOpen] = useState(false);
  const [editingVendor, setEditingVendor] = useState<Vendor | null>(null);
  const [viewingVendor, setViewingVendor] = useState<Vendor | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });
  const [formData, setFormData] = useState({
    name: '',
    contactInfo: '',
    purchaseTerms: '',
    address: '',
    notes: '',
  });

  const addVendor = (vendorData: Omit<Vendor, 'id' | 'createdAt'>) => {
    const newVendor: Vendor = {
      ...vendorData,
      id: Date.now().toString(),
      createdAt: new Date().toISOString(),
    };
    setVendors(prev => [...prev, newVendor]);
    setSnackbar({ open: true, message: 'Vendor added successfully!', severity: 'success' });
  };

  const updateVendor = (id: string, updates: Partial<Vendor>) => {
    setVendors(prev => prev.map(vendor => 
      vendor.id === id ? { ...vendor, ...updates } : vendor
    ));
    setSnackbar({ open: true, message: 'Vendor updated successfully!', severity: 'success' });
  };

  const deleteVendor = (id: string) => {
    setVendors(prev => prev.filter(vendor => vendor.id !== id));
    setSnackbar({ open: true, message: 'Vendor deleted successfully!', severity: 'success' });
  };

  const handleOpen = (vendor?: Vendor) => {
    if (vendor) {
      setEditingVendor(vendor);
      setFormData({
        name: vendor.name,
        contactInfo: vendor.contactInfo,
        purchaseTerms: vendor.purchaseTerms,
        address: vendor.address,
        notes: vendor.notes || '',
      });
    } else {
      setEditingVendor(null);
      setFormData({
        name: '',
        contactInfo: '',
        purchaseTerms: '',
        address: '',
        notes: '',
      });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingVendor(null);
  };

  const handleSubmit = () => {
    if (editingVendor) {
      updateVendor(editingVendor.id, formData);
    } else {
      addVendor(formData);
    }
    handleClose();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this vendor?')) {
      deleteVendor(id);
    }
  };

  const handleView = (vendor: Vendor) => {
    setViewingVendor(vendor);
    setViewDialogOpen(true);
  };

  const columns: GridColDef[] = [
    {
      field: 'name',
      headerName: 'Vendor Name',
      flex: 1,
      minWidth: 200,
      renderCell: (params) => (
        <Box display="flex" alignItems="center">
          <LocalShipping color="primary" sx={{ mr: 1, fontSize: 20 }} />
          <Typography variant="body2" fontWeight="medium">
            {params.value}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'contactInfo',
      headerName: 'Contact',
      width: 150,
      renderCell: (params) => (
        <Box display="flex" alignItems="center">
          <Phone color="action" sx={{ mr: 1, fontSize: 16 }} />
          <Typography variant="body2" color="text.secondary">
            {params.value}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'purchaseTerms',
      headerName: 'Purchase Terms',
      flex: 1,
      minWidth: 250,
      renderCell: (params) => (
        <Box display="flex" alignItems="center">
          <Description color="action" sx={{ mr: 1, fontSize: 16 }} />
          <Typography variant="body2" color="text.secondary" noWrap>
            {params.value}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'address',
      headerName: 'Address',
      flex: 1,
      minWidth: 250,
      renderCell: (params) => (
        <Box display="flex" alignItems="center">
          <LocationOn color="action" sx={{ mr: 1, fontSize: 16 }} />
          <Typography variant="body2" color="text.secondary" noWrap>
            {params.value}
          </Typography>
        </Box>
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
            Vendor Management
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage your vendors for raw material purchases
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
          Add Vendor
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
                  {vendors.length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Vendors
                </Typography>
              </Box>
              <LocalShipping sx={{ fontSize: 40, color: theme.palette.primary.main, opacity: 0.7 }} />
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
                  {vendors.filter(v => v.purchaseTerms.includes('credit')).length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Credit Terms
                </Typography>
              </Box>
              <Business sx={{ fontSize: 40, color: theme.palette.success.main, opacity: 0.7 }} />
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
                  {vendors.filter(v => v.purchaseTerms.includes('discount')).length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Discount Available
                </Typography>
              </Box>
              <Description sx={{ fontSize: 40, color: theme.palette.warning.main, opacity: 0.7 }} />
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
                  {vendors.filter(v => new Date(v.createdAt).getMonth() === new Date().getMonth()).length}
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
          rows={vendors}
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
            {editingVendor ? 'Edit Vendor' : 'Add New Vendor'}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {editingVendor ? 'Update vendor information' : 'Enter vendor details for purchase management'}
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Vendor Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                helperText="Enter the full name of the vendor"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Contact Information"
                value={formData.contactInfo}
                onChange={(e) => setFormData({ ...formData, contactInfo: e.target.value })}
                required
                helperText="Phone number or email"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Purchase Terms"
                value={formData.purchaseTerms}
                onChange={(e) => setFormData({ ...formData, purchaseTerms: e.target.value })}
                required
                helperText="Payment terms, credit period, discounts, etc."
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Address"
                multiline
                rows={3}
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                required
                helperText="Complete address of the vendor"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Notes (Optional)"
                multiline
                rows={2}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                helperText="Additional notes about the vendor"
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
            disabled={!formData.name || !formData.contactInfo || !formData.purchaseTerms || !formData.address}
            sx={{
              background: 'linear-gradient(135deg, #1976d2 0%, #1565c0 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #1565c0 0%, #0d47a1 100%)',
              },
            }}
          >
            {editingVendor ? 'Update Vendor' : 'Add Vendor'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* View Dialog */}
      <Dialog open={viewDialogOpen} onClose={() => setViewDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Typography variant="h6" component="div">
            Vendor Details
          </Typography>
        </DialogTitle>
        <DialogContent>
          {viewingVendor && (
            <Box sx={{ pt: 2 }}>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Box display="flex" alignItems="center" sx={{ mb: 2 }}>
                    <LocalShipping color="primary" sx={{ mr: 2, fontSize: 32 }} />
                    <Box>
                      <Typography variant="h6" fontWeight="bold">
                        {viewingVendor.name}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>
                
                <Grid item xs={12}>
                  <Box display="flex" alignItems="center" sx={{ mb: 2 }}>
                    <Phone color="action" sx={{ mr: 2 }} />
                    <Box>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Contact Information
                      </Typography>
                      <Typography variant="body1">
                        {viewingVendor.contactInfo}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>

                <Grid item xs={12}>
                  <Box display="flex" alignItems="flex-start" sx={{ mb: 2 }}>
                    <Description color="action" sx={{ mr: 2, mt: 0.5 }} />
                    <Box>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Purchase Terms
                      </Typography>
                      <Typography variant="body1">
                        {viewingVendor.purchaseTerms}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>

                <Grid item xs={12}>
                  <Box display="flex" alignItems="flex-start" sx={{ mb: 2 }}>
                    <LocationOn color="action" sx={{ mr: 2, mt: 0.5 }} />
                    <Box>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Address
                      </Typography>
                      <Typography variant="body1">
                        {viewingVendor.address}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>

                {viewingVendor.notes && (
                  <Grid item xs={12}>
                    <Box display="flex" alignItems="flex-start" sx={{ mb: 2 }}>
                      <Box>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          Notes
                        </Typography>
                        <Typography variant="body1">
                          {viewingVendor.notes}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                )}

                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary">
                    Created on: {new Date(viewingVendor.createdAt).toLocaleDateString('en-IN', {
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
              if (viewingVendor) handleOpen(viewingVendor);
            }}
            variant="contained"
            startIcon={<Edit />}
          >
            Edit Vendor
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

export default Vendors;