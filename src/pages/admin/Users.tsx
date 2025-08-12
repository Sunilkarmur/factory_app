import React, { useState } from 'react';
import { Container, Box, Typography, Chip, Avatar } from '@mui/material';
import { Edit, Delete, Block, CheckCircle } from '@mui/icons-material';
import DataTable, { Column, Action } from 'components/ui/DataTable';
import ConfirmDialog from 'components/ui/ConfirmDialog';
import { useGetUsersQuery, useDeleteUserMutation, User } from 'store/api/usersApi';
import { addToast } from 'store/slices/uiSlice';
import { useDispatch } from 'react-redux';

const UsersPage: React.FC = () => {
  const dispatch = useDispatch();
  const { data: users = [], isLoading } = useGetUsersQuery({});
  const [deleteUser] = useDeleteUserMutation();
  const [deleteDialog, setDeleteDialog] = useState<{ open: boolean; user?: User }>({ open: false });

  const columns: Column[] = [
    {
      id: 'user',
      label: 'User',
      format: (value, row: User) => (
        <Box sx={{ display: 'flex', alignItems: 'center' }}>
          <Avatar sx={{ mr: 2, bgcolor: 'primary.main' }}>
            {row.name.charAt(0).toUpperCase()}
          </Avatar>
          <Box>
            <Typography variant="body2" fontWeight={600}>
              {row.name}
            </Typography>
            <Typography variant="caption" color="text.secondary">
              {row.email}
            </Typography>
          </Box>
        </Box>
      ),
    },
    {
      id: 'role',
      label: 'Role',
      format: (value) => (
        <Chip
          label={value}
          size="small"
          color="primary"
          variant="outlined"
        />
      ),
    },
    {
      id: 'status',
      label: 'Status',
      format: (value) => (
        <Chip
          label={value}
          size="small"
          color={value === 'active' ? 'success' : value === 'suspended' ? 'error' : 'default'}
          icon={value === 'active' ? <CheckCircle /> : <Block />}
        />
      ),
    },
    {
      id: 'last_login',
      label: 'Last Login',
      format: (value) => value ? new Date(value).toLocaleDateString() : 'Never',
    },
    {
      id: 'created_at',
      label: 'Created',
      format: (value) => new Date(value).toLocaleDateString(),
    },
  ];

  const actions: Action[] = [
    {
      icon: Edit,
      label: 'Edit User',
      onClick: (user) => {
        // Handle edit
        console.log('Edit user:', user);
      },
      color: 'primary',
    },
    {
      icon: Delete,
      label: 'Delete User',
      onClick: (user) => {
        setDeleteDialog({ open: true, user });
      },
      color: 'error',
    },
  ];

  const handleDeleteConfirm = async () => {
    if (deleteDialog.user) {
      try {
        await deleteUser(deleteDialog.user.id).unwrap();
        dispatch(addToast({
          type: 'success',
          title: 'User Deleted',
          message: `${deleteDialog.user.name} has been deleted successfully`,
        }));
      } catch (error) {
        dispatch(addToast({
          type: 'error',
          title: 'Delete Failed',
          message: 'Failed to delete user',
        }));
      }
    }
    setDeleteDialog({ open: false });
  };

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Box sx={{ mb: 3 }}>
        <Typography variant="h4" component="h1" fontWeight="bold" gutterBottom>
          Users Management
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Manage system users, roles, and permissions
        </Typography>
      </Box>

      <DataTable
        title="Users"
        columns={columns}
        data={users}
        actions={actions}
        loading={isLoading}
        searchable
        selectable
        onAdd={() => console.log('Add user')}
        addButtonText="Add User"
        emptyMessage="No users found"
      />

      <ConfirmDialog
        open={deleteDialog.open}
        onClose={() => setDeleteDialog({ open: false })}
        onConfirm={handleDeleteConfirm}
        title="Delete User"
        message={`Are you sure you want to delete ${deleteDialog.user?.name}? This action cannot be undone.`}
        type="danger"
        confirmText="Delete"
      />
    </Container>
  );
};

export default UsersPage;