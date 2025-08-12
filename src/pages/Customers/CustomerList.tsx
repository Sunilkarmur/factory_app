import React from 'react';
import {
  Box,
  Typography,
  Button,
  Grid,
  Card,
  CardContent,
  IconButton,
  Avatar,
  CircularProgress,
  Chip,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  People,
  Phone,
  Email,
} from '@mui/icons-material';
import { useCustomers, useDeleteCustomer } from '../../hooks/useCustomers';
import { Customer } from '../../types';

interface CustomerListProps {
  onEdit: (customer: Customer) => void;
  onAdd: () => void;
}

const CustomerList: React.FC<CustomerListProps> = ({ onEdit, onAdd }) => {
  const { data: customers, isLoading } = useCustomers();
  const deleteCustomerMutation = useDeleteCustomer();

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this customer?')) {
      deleteCustomerMutation.mutate(id);
    }
  };

  if (isLoading) {
    return (
      <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
        <CircularProgress />
      </Box>
    );
  }

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" component="h1" fontWeight="bold">
          Customers
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={onAdd}
          sx={{ borderRadius: 2 }}
        >
          Add Customer
        </Button>
      </Box>

      <Grid container spacing={3}>
        {customers?.map((customer) => (
          <Grid item xs={12} md={6} lg={4} key={customer.id}>
            <Card 
              elevation={2}
              sx={{
                height: '100%',
                transition: 'all 0.2s ease-in-out',
                '&:hover': {
                  elevation: 4,
                  transform: 'translateY(-2px)',
                },
              }}
            >
              <CardContent>
                <Box display="flex" justifyContent="space-between" alignItems="flex-start" mb={2}>
                  <Avatar sx={{ bgcolor: 'success.main', width: 48, height: 48 }}>
                    <People />
                  </Avatar>
                  <Box>
                    <IconButton
                      size="small"
                      onClick={() => onEdit(customer)}
                      sx={{ mr: 1 }}
                    >
                      <Edit fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleDelete(customer.id)}
                      color="error"
                    >
                      <Delete fontSize="small" />
                    </IconButton>
                  </Box>
                </Box>
                
                <Typography variant="h6" gutterBottom fontWeight="bold">
                  {customer.name}
                </Typography>
                <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                  {customer.address}
                </Typography>
                
                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1, mb: 2 }}>
                  <Chip
                    icon={<Phone sx={{ fontSize: 16 }} />}
                    label={customer.phone}
                    size="small"
                    variant="outlined"
                  />
                  <Chip
                    icon={<Email sx={{ fontSize: 16 }} />}
                    label={customer.email}
                    size="small"
                    variant="outlined"
                  />
                </Box>
                
                {customer.gstin && (
                  <Typography variant="caption" display="block">
                    GSTIN: {customer.gstin}
                  </Typography>
                )}
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {customers?.length === 0 && (
        <Box textAlign="center" py={8}>
          <Avatar sx={{ bgcolor: 'grey.200', width: 80, height: 80, mx: 'auto', mb: 2 }}>
            <People sx={{ fontSize: 40, color: 'grey.500' }} />
          </Avatar>
          <Typography variant="h6" gutterBottom>
            No customers found
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Get started by adding your first customer
          </Typography>
          <Button variant="contained" onClick={onAdd}>
            Add Customer
          </Button>
        </Box>
      )}
    </Box>
  );
};

export default CustomerList;