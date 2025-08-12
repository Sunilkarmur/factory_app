import React, { useEffect, useState } from 'react';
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
  Business,
  Edit,
  Delete,
  Email,
  Phone,
  LocationOn,
  AccountBalance,
  Visibility,
} from '@mui/icons-material';
import { companyService } from 'services/companyService';
import { Company } from './types';

const Companies: React.FC = () => {
  const theme = useTheme();
  
  // Mock companies data with more comprehensive information
  const [companies, setCompanies] = useState<Company[]>([]);
  
  const [open, setOpen] = useState(false);
  const [editingCompany, setEditingCompany] = useState<Company | null>(null);
  const [viewingCompany, setViewingCompany] = useState<Company | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    gstin: '',
    email: '',
    contactNumber: '',
    bankDetails: '',
  });

  // Fetch companies from the API when the component mounts
    const fetchCompanies = async () => {
      try {
        const response = await companyService.getAll();
        console.log('Fetched companies:', response);
        
        setCompanies(response as Company[]);
      } catch (error) {
        console.error('Failed to fetch companies:', error);
        setSnackbar({ open: true, message: 'Failed to load companies', severity: 'error' });
      }
    };

  useEffect(() => {
    
    fetchCompanies();
  }, []);

  const addCompany = async (companyData: Omit<Company, 'id' | 'createdAt'>) => {
    // const newCompany: Company = {
    //   ...companyData,
    //   id: Date.now().toString(),
    //   createdAt: new Date().toISOString(),
    // };
    const response = await companyService.create(companyData)
    if (response) {
      fetchCompanies();
      setSnackbar({ open: true, message: 'Company added successfully!', severity: 'success' });
    }
    // setCompanies(prev => [...prev, newCompany]);
    setSnackbar({ open: true, message: 'Server Error!', severity: 'error' });
  };

  const updateCompany = (id: string, updates: Partial<Company>) => {
    setCompanies(prev => prev.map(company => 
      company.id === id ? { ...company, ...updates } : company
    ));
    setSnackbar({ open: true, message: 'Company updated successfully!', severity: 'success' });
  };

  const deleteCompany = (id: string) => {
    setCompanies(prev => prev.filter(company => company.id !== id));
    setSnackbar({ open: true, message: 'Company deleted successfully!', severity: 'success' });
  };

  const handleOpen = (company?: Company) => {
    if (company) {
      setEditingCompany(company);
      setFormData({
        name: company.name,
        address: company.address,
        gstin: company.gstin,
        email: company.email,
        contactNumber: company.contact_number,
        bankDetails: company.bank_details || '',
      });
    } else {
      setEditingCompany(null);
      setFormData({
        name: '',
        address: '',
        gstin: '',
        email: '',
        contactNumber: '',
        bankDetails: '',
      });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingCompany(null);
  };

  const handleSubmit = () => {
    if (editingCompany) {
      updateCompany(editingCompany.id, formData);
    } else {
      addCompany(formData);
    }
    handleClose();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this company? This action cannot be undone.')) {
      deleteCompany(id);
    }
  };

  const handleView = (company: Company) => {
    setViewingCompany(company);
    setViewDialogOpen(true);
  };

  const columns: GridColDef[] = [
    {
      field: 'name',
      headerName: 'Company Name',
      flex: 1,
      minWidth: 200,
      renderCell: (params) => (
        <Box display="flex" alignItems="center">
          <Business color="primary" sx={{ mr: 1, fontSize: 20 }} />
          <Typography variant="body2" fontWeight="medium">
            {params.value}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'gstin',
      headerName: 'GSTIN',
      width: 150,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color="primary"
          variant="outlined"
          size="small"
        />
      ),
    },
    {
      field: 'email',
      headerName: 'Email',
      flex: 1,
      minWidth: 200,
      renderCell: (params) => (
        <Box display="flex" alignItems="center">
          <Email color="action" sx={{ mr: 1, fontSize: 16 }} />
          <Typography variant="body2" color="text.secondary">
            {params.value}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'contactNumber',
      headerName: 'Contact',
      width: 140,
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
            Company Management
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Manage your companies for billing and invoice generation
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
          Add Company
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
                  {companies.length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Companies
                </Typography>
              </Box>
              <Business sx={{ fontSize: 40, color: theme.palette.primary.main, opacity: 0.7 }} />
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
                  {companies.filter(c => c.bank_details).length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  With Bank Details
                </Typography>
              </Box>
              <AccountBalance sx={{ fontSize: 40, color: theme.palette.success.main, opacity: 0.7 }} />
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
                  {companies.filter(c => c.gstin.startsWith('27')).length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Maharashtra GST
                </Typography>
              </Box>
              <LocationOn sx={{ fontSize: 40, color: theme.palette.warning.main, opacity: 0.7 }} />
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
                  {companies.filter(c => new Date(c.createdAt).getMonth() === new Date().getMonth()).length}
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
          rows={companies}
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
            {editingCompany ? 'Edit Company' : 'Add New Company'}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {editingCompany ? 'Update company information' : 'Enter company details for billing and invoices'}
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Company Name"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                required
                helperText="Enter the full legal name of the company"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="GSTIN"
                value={formData.gstin}
                onChange={(e) => setFormData({ ...formData, gstin: e.target.value.toUpperCase() })}
                required
                helperText="15-digit GST Identification Number"
                inputProps={{ maxLength: 15 }}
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
                helperText="Complete business address including city, state, and pincode"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                required
                helperText="Primary business email address"
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Contact Number"
                value={formData.contactNumber}
                onChange={(e) => setFormData({ ...formData, contactNumber: e.target.value })}
                required
                helperText="Primary contact number with country code"
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Bank Details (Optional)"
                multiline
                rows={2}
                value={formData.bankDetails}
                onChange={(e) => setFormData({ ...formData, bankDetails: e.target.value })}
                helperText="Bank name, account number, and IFSC code for invoices"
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
            disabled={!formData.name || !formData.gstin || !formData.email || !formData.contactNumber || !formData.address}
            sx={{
              background: 'linear-gradient(135deg, #1976d2 0%, #1565c0 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #1565c0 0%, #0d47a1 100%)',
              },
            }}
          >
            {editingCompany ? 'Update Company' : 'Add Company'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* View Dialog */}
      <Dialog open={viewDialogOpen} onClose={() => setViewDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          <Typography variant="h6" component="div">
            Company Details
          </Typography>
        </DialogTitle>
        <DialogContent>
          {viewingCompany && (
            <Box sx={{ pt: 2 }}>
              <Grid container spacing={3}>
                <Grid item xs={12}>
                  <Box display="flex" alignItems="center" sx={{ mb: 2 }}>
                    <Business color="primary" sx={{ mr: 2, fontSize: 32 }} />
                    <Box>
                      <Typography variant="h6" fontWeight="bold">
                        {viewingCompany.name}
                      </Typography>
                      <Chip label={viewingCompany.gstin} color="primary" size="small" />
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
                        {viewingCompany.address}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Box display="flex" alignItems="center" sx={{ mb: 2 }}>
                    <Email color="action" sx={{ mr: 2 }} />
                    <Box>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Email
                      </Typography>
                      <Typography variant="body1">
                        {viewingCompany.email}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>

                <Grid item xs={12} sm={6}>
                  <Box display="flex" alignItems="center" sx={{ mb: 2 }}>
                    <Phone color="action" sx={{ mr: 2 }} />
                    <Box>
                      <Typography variant="body2" color="text.secondary" gutterBottom>
                        Contact
                      </Typography>
                      <Typography variant="body1">
                        {viewingCompany.contactNumber}
                      </Typography>
                    </Box>
                  </Box>
                </Grid>

                {viewingCompany.bankDetails && (
                  <Grid item xs={12}>
                    <Box display="flex" alignItems="flex-start" sx={{ mb: 2 }}>
                      <AccountBalance color="action" sx={{ mr: 2, mt: 0.5 }} />
                      <Box>
                        <Typography variant="body2" color="text.secondary" gutterBottom>
                          Bank Details
                        </Typography>
                        <Typography variant="body1">
                          {viewingCompany.bankDetails}
                        </Typography>
                      </Box>
                    </Box>
                  </Grid>
                )}

                <Grid item xs={12}>
                  <Typography variant="body2" color="text.secondary">
                    Created on: {new Date(viewingCompany.createdAt).toLocaleDateString('en-IN', {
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
              if (viewingCompany) handleOpen(viewingCompany);
            }}
            variant="contained"
            startIcon={<Edit />}
          >
            Edit Company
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

export default Companies;