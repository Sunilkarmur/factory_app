import React from 'react';
import {
  Box,
  Typography,
  Button,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Avatar,
  CircularProgress,
  Chip,
} from '@mui/material';
import {
  Add,
  Edit,
  Delete,
  ShoppingCart,
  CalendarToday,
  AttachMoney,
} from '@mui/icons-material';
import { usePurchases, useDeletePurchase } from '../../hooks/usePurchases';
import { Purchase } from '../../types';
import { format } from 'date-fns';

interface PurchaseListProps {
  onEdit: (purchase: Purchase) => void;
  onAdd: () => void;
}

const PurchaseList: React.FC<PurchaseListProps> = ({ onEdit, onAdd }) => {
  const { data: purchases, isLoading } = usePurchases();
  const deletePurchaseMutation = useDeletePurchase();

  const handleDelete = async (id: string) => {
    if (window.confirm('Are you sure you want to delete this purchase?')) {
      deletePurchaseMutation.mutate(id);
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
          Purchases
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={onAdd}
          sx={{ borderRadius: 2 }}
        >
          Add Purchase
        </Button>
      </Box>

      {purchases && purchases.length > 0 ? (
        <TableContainer component={Paper} elevation={2}>
          <Table>
            <TableHead>
              <TableRow sx={{ bgcolor: 'grey.50' }}>
                <TableCell>Product</TableCell>
                <TableCell>Vendor</TableCell>
                <TableCell>Quantity</TableCell>
                <TableCell>Unit Price</TableCell>
                <TableCell>Total</TableCell>
                <TableCell>Date</TableCell>
                <TableCell align="right">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {purchases.map((purchase) => (
                <TableRow key={purchase.id} hover>
                  <TableCell>
                    <Box display="flex" alignItems="center">
                      <Avatar sx={{ bgcolor: 'info.main', mr: 2, width: 32, height: 32 }}>
                        <ShoppingCart fontSize="small" />
                      </Avatar>
                      <Typography variant="body2" fontWeight={600}>
                        {purchase.product_name}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{purchase.vendor.name}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{purchase.quantity}</Typography>
                  </TableCell>
                  <TableCell>
                    <Box display="flex" alignItems="center">
                      <AttachMoney fontSize="small" sx={{ mr: 0.5 }} />
                      <Typography variant="body2">
                        {purchase.purchase_price.toFixed(2)}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Box display="flex" alignItems="center">
                      <AttachMoney fontSize="small" sx={{ mr: 0.5 }} />
                      <Typography variant="body2" fontWeight={600}>
                        {purchase.total_amount.toFixed(2)}
                      </Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      icon={<CalendarToday sx={{ fontSize: 16 }} />}
                      label={format(new Date(purchase.date), 'MMM dd, yyyy')}
                      size="small"
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell align="right">
                    <IconButton
                      size="small"
                      onClick={() => onEdit(purchase)}
                      sx={{ mr: 1 }}
                    >
                      <Edit fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      onClick={() => handleDelete(purchase.id)}
                      color="error"
                    >
                      <Delete fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      ) : (
        <Box textAlign="center" py={8}>
          <Avatar sx={{ bgcolor: 'grey.200', width: 80, height: 80, mx: 'auto', mb: 2 }}>
            <ShoppingCart sx={{ fontSize: 40, color: 'grey.500' }} />
          </Avatar>
          <Typography variant="h6" gutterBottom>
            No purchases found
          </Typography>
          <Typography color="text.secondary" sx={{ mb: 3 }}>
            Get started by recording your first purchase
          </Typography>
          <Button variant="contained" onClick={onAdd}>
            Add Purchase
          </Button>
        </Box>
      )}
    </Box>
  );
};

export default PurchaseList;