import React from 'react';
import { useForm, Controller } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Button,
  Grid,
  IconButton,
  Box,
  MenuItem,
} from '@mui/material';
import { Close } from '@mui/icons-material';
import { useCreatePurchase, useUpdatePurchase } from '../../hooks/usePurchases';
import { useVendors } from '../../hooks/useVendors';
import { Purchase } from '../../types';
import { format } from 'date-fns';

const schema = yup.object({
  vendor_id: yup.string().required('Vendor is required'),
  product_name: yup.string().required('Product name is required'),
  quantity: yup.number().min(0.01, 'Quantity must be greater than 0').required('Quantity is required'),
  purchase_price: yup.number().min(0, 'Price must be positive').required('Purchase price is required'),
  date: yup.string().required('Date is required'),
});

type FormData = yup.InferType<typeof schema>;

interface PurchaseFormProps {
  purchase?: Purchase;
  onClose: () => void;
}

const PurchaseForm: React.FC<PurchaseFormProps> = ({ purchase, onClose }) => {
  const createPurchaseMutation = useCreatePurchase();
  const updatePurchaseMutation = useUpdatePurchase();
  const { data: vendors } = useVendors();
  
  const { control, handleSubmit, formState: { errors } } = useForm<FormData>({
    resolver: yupResolver(schema),
    defaultValues: purchase ? {
      vendor_id: purchase.vendor_id,
      product_name: purchase.product_name,
      quantity: purchase.quantity,
      purchase_price: purchase.purchase_price,
      date: format(new Date(purchase.date), 'yyyy-MM-dd'),
    } : {
      date: format(new Date(), 'yyyy-MM-dd'),
    },
  });

  const onSubmit = async (data: FormData) => {
    try {
      if (purchase) {
        await updatePurchaseMutation.mutateAsync({ id: purchase.id, purchase: data });
      } else {
        await createPurchaseMutation.mutateAsync(data);
      }
      onClose();
    } catch (error) {
      console.error('Error saving purchase:', error);
    }
  };

  const isLoading = createPurchaseMutation.isPending || updatePurchaseMutation.isPending;

  return (
    <Dialog open onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          {purchase ? 'Edit Purchase' : 'Add Purchase'}
          <IconButton onClick={onClose} size="small">
            <Close />
          </IconButton>
        </Box>
      </DialogTitle>

      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogContent dividers>
          <Grid container spacing={3}>
            <Grid item xs={12}>
              <Controller
                name="vendor_id"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    select
                    label="Vendor"
                    fullWidth
                    required
                    error={!!errors.vendor_id}
                    helperText={errors.vendor_id?.message}
                  >
                    {vendors?.map((vendor) => (
                      <MenuItem key={vendor.id} value={vendor.id}>
                        {vendor.name}
                      </MenuItem>
                    ))}
                  </TextField>
                )}
              />
            </Grid>

            <Grid item xs={12}>
              <Controller
                name="product_name"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Product Name"
                    fullWidth
                    required
                    error={!!errors.product_name}
                    helperText={errors.product_name?.message}
                  />
                )}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <Controller
                name="quantity"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Quantity"
                    type="number"
                    fullWidth
                    required
                    inputProps={{ step: '0.01' }}
                    error={!!errors.quantity}
                    helperText={errors.quantity?.message}
                  />
                )}
              />
            </Grid>

            <Grid item xs={12} md={6}>
              <Controller
                name="purchase_price"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Purchase Price"
                    type="number"
                    fullWidth
                    required
                    inputProps={{ step: '0.01' }}
                    error={!!errors.purchase_price}
                    helperText={errors.purchase_price?.message}
                  />
                )}
              />
            </Grid>

            <Grid item xs={12}>
              <Controller
                name="date"
                control={control}
                render={({ field }) => (
                  <TextField
                    {...field}
                    label="Purchase Date"
                    type="date"
                    fullWidth
                    required
                    InputLabelProps={{ shrink: true }}
                    error={!!errors.date}
                    helperText={errors.date?.message}
                  />
                )}
              />
            </Grid>
          </Grid>
        </DialogContent>

        <DialogActions sx={{ p: 3 }}>
          <Button onClick={onClose} color="inherit">
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            disabled={isLoading}
          >
            {isLoading ? 'Saving...' : purchase ? 'Update Purchase' : 'Create Purchase'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default PurchaseForm;