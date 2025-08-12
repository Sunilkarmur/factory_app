import React from 'react';
import {
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemAvatar,
  ListItemText,
  Avatar,
  Chip,
  Paper,
  Box,
  IconButton,
} from '@mui/material';
import {
  Description,
  Receipt,
  ShoppingCart,
  AccessTime,
  MoreVert,
} from '@mui/icons-material';

const RecentActivity: React.FC = () => {
  const activities = [
    {
      id: 1,
      type: 'quotation',
      title: 'New Quotation Created',
      description: 'Quotation #QT-001 for ABC Company',
      time: '2 hours ago',
      icon: Description,
      color: 'primary.main',
    },
    {
      id: 2,
      type: 'invoice',
      title: 'Invoice Generated',
      description: 'Tax Invoice #INV-001 sent to customer',
      time: '4 hours ago',
      icon: Receipt,
      color: 'success.main',
    },
    {
      id: 3,
      type: 'purchase',
      title: 'Purchase Order',
      description: 'Raw materials ordered from XYZ Vendor',
      time: '1 day ago',
      icon: ShoppingCart,
      color: 'secondary.main',
    },
  ];

  return (
    <Paper 
      elevation={0} 
      sx={{ 
        border: '1px solid',
        borderColor: 'grey.200',
        borderRadius: 3,
        height: 'fit-content'
      }}
    >
      <CardContent sx={{ p: 3 }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
          <Typography variant="h6" fontWeight="bold">
            Recent Activity
          </Typography>
          <IconButton size="small">
            <MoreVert />
          </IconButton>
        </Box>
        
        <List disablePadding>
          {activities.map((activity, index) => {
            const Icon = activity.icon;
            return (
              <ListItem 
                key={activity.id} 
                divider={index < activities.length - 1}
                sx={{ 
                  px: 0,
                  py: 2,
                  '&:hover': {
                    bgcolor: 'grey.50',
                    borderRadius: 2,
                    mx: -1,
                    px: 1
                  }
                }}
              >
                <ListItemAvatar>
                  <Avatar sx={{ 
                    bgcolor: activity.color, 
                    width: 44, 
                    height: 44,
                    boxShadow: '0 2px 8px rgba(0,0,0,0.15)'
                  }}>
                    <Icon sx={{ fontSize: 22 }} />
                  </Avatar>
                </ListItemAvatar>
                
                <ListItemText
                  primary={
                    <Typography variant="body2" fontWeight={600} sx={{ mb: 0.5 }}>
                      {activity.title}
                    </Typography>
                  }
                  secondary={
                    <Typography variant="body2" color="text.secondary">
                      {activity.description}
                    </Typography>
                  }
                />
                
                <Chip
                  icon={<AccessTime sx={{ fontSize: 16 }} />}
                  label={activity.time}
                  size="small"
                  variant="outlined"
                  sx={{ 
                    fontSize: '0.75rem',
                    height: 24,
                    '& .MuiChip-label': {
                      px: 1
                    }
                  }}
                />
              </ListItem>
            );
          })}
        </List>
        
        <Box sx={{ mt: 2, textAlign: 'center' }}>
          <Typography 
            variant="body2" 
            color="primary" 
            sx={{ 
              cursor: 'pointer',
              '&:hover': { textDecoration: 'underline' }
            }}
          >
            View All Activities
          </Typography>
        </Box>
      </CardContent>
    </Paper>
  );
};

export default RecentActivity;