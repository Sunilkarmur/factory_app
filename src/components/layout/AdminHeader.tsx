import React from 'react';
import {
  AppBar as MuiAppBar,
  Toolbar,
  Typography,
  Button,
  Box,
  IconButton,
} from '@mui/material';
import {
  Factory,
  Logout,
  Menu as MenuIcon,
} from '@mui/icons-material';
import { useAuth } from 'contexts/AuthContext';
import { useDispatch } from 'react-redux';
import { logout } from 'store/slices/authSlice';

interface AppBarProps {
  onMenuToggle: () => void;
  isMobile: boolean;
}

const AppBar: React.FC<AppBarProps> = ({ onMenuToggle, isMobile }) => {
  const { user, logout: onLogout } = useAuth();
  const dispatch = useDispatch()

  const handleLogout = () => {
    dispatch(logout())
    onLogout()
  }

  return (
    <MuiAppBar 
      position="fixed" 
      sx={{ 
        zIndex: (theme) => theme.zIndex.drawer + 1,
        background: 'linear-gradient(135deg, #1976d2 0%, #1565c0 100%)',
      }}
    >
      <Toolbar>
        {isMobile && (
          <IconButton
            color="inherit"
            edge="start"
            onClick={onMenuToggle}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
        )}
        
        <Factory sx={{ mr: 2 }} />
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Factory Management System
        </Typography>
        
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant="body2">
            Welcome, {user?.name}
          </Typography>
          <Button
            color="inherit"
            startIcon={<Logout />}
            onClick={handleLogout}
            sx={{
              '&:hover': {
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
              },
            }}
          >
            Logout
          </Button>
        </Box>
      </Toolbar>
    </MuiAppBar>
  );
};

export default AppBar;