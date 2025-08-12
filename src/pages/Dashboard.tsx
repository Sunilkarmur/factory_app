import React from 'react';
import {
  Grid,
  Typography,
  Box,
  Card,
  CardContent,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  useTheme,
  LinearProgress,
  Chip,
  Avatar,
  Divider,
  Button,
} from '@mui/material';
import {
  TrendingUp,
  People,
  LocalShipping,
  Inventory,
  RequestQuote,
  Receipt,
  ShoppingCart,
  AttachMoney,
  Business,
  Assessment,
  Today,
  CalendarMonth,
  ArrowUpward,
  ArrowDownward,
  Visibility,
} from '@mui/icons-material';
import { useNavigate } from 'react-router-dom';

const Dashboard: React.FC = () => {
  const theme = useTheme();
  const navigate = useNavigate();

  const currentMonth = new Date().toLocaleString('default', { month: 'long', year: 'numeric' });
  const today = new Date().toLocaleDateString();

  // Mock data for demonstration
  const stats = {
    totalRevenue: 2450000,
    totalCustomers: 45,
    monthlyQuotations: 23,
    monthlyInvoices: 18,
    totalVendors: 12,
    totalProducts: 156,
    monthlyPurchases: 34,
  };

  // Mock growth data
  const growthData = {
    customers: 12.5,
    revenue: 8.3,
    quotations: -2.1,
    invoices: 15.7,
  };

  const statCards = [
    {
      title: 'Total Revenue',
      value: `₹${stats.totalRevenue.toLocaleString()}`,
      icon: <AttachMoney />,
      color: theme.palette.success.main,
      growth: growthData.revenue,
      subtitle: 'All time revenue',
    },
    {
      title: 'Total Customers',
      value: stats.totalCustomers,
      icon: <People />,
      color: theme.palette.primary.main,
      growth: growthData.customers,
      subtitle: 'Active customers',
    },
    {
      title: 'Monthly Quotations',
      value: stats.monthlyQuotations,
      icon: <RequestQuote />,
      color: theme.palette.warning.main,
      growth: growthData.quotations,
      subtitle: `This month (${currentMonth})`,
    },
    {
      title: 'Monthly Invoices',
      value: stats.monthlyInvoices,
      icon: <Receipt />,
      color: theme.palette.info.main,
      growth: growthData.invoices,
      subtitle: `This month (${currentMonth})`,
    },
  ];

  const quickStats = [
    { label: 'Total Vendors', value: stats.totalVendors, icon: <LocalShipping />, color: theme.palette.secondary.main },
    { label: 'Total Products', value: stats.totalProducts, icon: <Inventory />, color: theme.palette.success.main },
    { label: 'Monthly Purchases', value: stats.monthlyPurchases, icon: <ShoppingCart />, color: theme.palette.error.main },
  ];

  // Mock recent data
  const recentQuotations = [
    { id: '1', customerName: 'ABC Industries', total: 125000, status: 'accepted', date: '2024-01-15' },
    { id: '2', customerName: 'XYZ Corp', total: 89000, status: 'sent', date: '2024-01-14' },
    { id: '3', customerName: 'Tech Solutions', total: 156000, status: 'draft', date: '2024-01-13' },
  ];

  const recentInvoices = [
    { id: '1', customerName: 'ABC Industries', total: 125000, type: 'tax', status: 'paid', date: '2024-01-15' },
    { id: '2', customerName: 'Global Exports', total: 234000, type: 'export', status: 'sent', date: '2024-01-14' },
    { id: '3', customerName: 'Local Traders', total: 67000, type: 'performa', status: 'draft', date: '2024-01-13' },
  ];

  const recentPurchases = [
    { id: '1', productName: 'Steel Rods', vendor: 'Metal Suppliers', amount: 45000, date: '2024-01-15' },
    { id: '2', productName: 'Aluminum Sheets', vendor: 'Raw Materials Co', amount: 78000, date: '2024-01-14' },
    { id: '3', productName: 'Copper Wire', vendor: 'Wire Industries', amount: 23000, date: '2024-01-13' },
  ];

  const quickActions = [
    { label: 'New Quotation', icon: <RequestQuote />, path: '/quotations', color: theme.palette.warning.main },
    { label: 'New Invoice', icon: <Receipt />, path: '/invoices', color: theme.palette.info.main },
    { label: 'Add Customer', icon: <People />, path: '/customers', color: theme.palette.primary.main },
    { label: 'Add Product', icon: <Inventory />, path: '/products', color: theme.palette.success.main },
  ];

  return (
    <Box>
      {/* Header Section */}
      <Box sx={{ mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold', color: theme.palette.primary.main, mb: 1 }}>
          Dashboard Overview
        </Typography>
        <Box display="flex" alignItems="center" gap={2}>
          <Chip
            icon={<Today />}
            label={`Today: ${today}`}
            variant="outlined"
            color="primary"
          />
          <Chip
            icon={<CalendarMonth />}
            label={currentMonth}
            variant="outlined"
            color="secondary"
          />
        </Box>
      </Box>

      {/* Main Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {statCards.map((card, index) => (
          <Grid item xs={12} sm={6} lg={3} key={index}>
            <Card
              sx={{
                background: `linear-gradient(135deg, ${card.color}15 0%, ${card.color}25 100%)`,
                border: `1px solid ${card.color}30`,
                transition: 'all 0.3s ease-in-out',
                '&:hover': {
                  transform: 'translateY(-8px)',
                  boxShadow: `0 12px 40px ${card.color}30`,
                },
              }}
            >
              <CardContent>
                <Box display="flex" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                  <Avatar
                    sx={{
                      backgroundColor: card.color,
                      width: 56,
                      height: 56,
                    }}
                  >
                    {card.icon}
                  </Avatar>
                  <Box display="flex" alignItems="center">
                    {card.growth > 0 ? (
                      <ArrowUpward sx={{ color: theme.palette.success.main, fontSize: 20 }} />
                    ) : (
                      <ArrowDownward sx={{ color: theme.palette.error.main, fontSize: 20 }} />
                    )}
                    <Typography
                      variant="body2"
                      sx={{
                        color: card.growth > 0 ? theme.palette.success.main : theme.palette.error.main,
                        fontWeight: 'bold',
                      }}
                    >
                      {Math.abs(card.growth)}%
                    </Typography>
                  </Box>
                </Box>
                
                <Typography variant="h4" fontWeight="bold" color={card.color} sx={{ mb: 1 }}>
                  {card.value}
                </Typography>
                
                <Typography variant="h6" color="text.primary" sx={{ mb: 0.5 }}>
                  {card.title}
                </Typography>
                
                <Typography variant="body2" color="text.secondary">
                  {card.subtitle}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Quick Stats Row */}
      <Grid container spacing={3} sx={{ mb: 4 }}>
        {quickStats.map((stat, index) => (
          <Grid item xs={12} sm={4} key={index}>
            <Card sx={{ background: 'linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%)' }}>
              <CardContent>
                <Box display="flex" alignItems="center" justifyContent="space-between">
                  <Box>
                    <Typography variant="h5" fontWeight="bold" color={stat.color}>
                      {stat.value}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {stat.label}
                    </Typography>
                  </Box>
                  <Avatar sx={{ backgroundColor: `${stat.color}20`, color: stat.color }}>
                    {stat.icon}
                  </Avatar>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Quick Actions */}
      <Card sx={{ mb: 4, background: 'linear-gradient(135deg, #667eea15 0%, #764ba225 100%)' }}>
        <CardContent>
          <Typography variant="h6" sx={{ mb: 3, display: 'flex', alignItems: 'center' }}>
            <Assessment sx={{ mr: 1 }} />
            Quick Actions
          </Typography>
          <Grid container spacing={2}>
            {quickActions.map((action, index) => (
              <Grid item xs={6} sm={3} key={index}>
                <Button
                  fullWidth
                  variant="outlined"
                  startIcon={action.icon}
                  onClick={() => navigate(action.path)}
                  sx={{
                    py: 1.5,
                    borderColor: `${action.color}50`,
                    color: action.color,
                    '&:hover': {
                      borderColor: action.color,
                      backgroundColor: `${action.color}10`,
                    },
                  }}
                >
                  {action.label}
                </Button>
              </Grid>
            ))}
          </Grid>
        </CardContent>
      </Card>

      {/* Recent Activities */}
      <Grid container spacing={3}>
        {/* Recent Quotations */}
        <Grid item xs={12} lg={4}>
          <Card sx={{ height: 450 }}>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center' }}>
                  <RequestQuote sx={{ mr: 1, color: theme.palette.warning.main }} />
                  Recent Quotations
                </Typography>
                <Button
                  size="small"
                  endIcon={<Visibility />}
                  onClick={() => navigate('/quotations')}
                >
                  View All
                </Button>
              </Box>
              <Divider sx={{ mb: 2 }} />
              
              <List sx={{ maxHeight: 320, overflow: 'auto' }}>
                {recentQuotations.map((quotation) => (
                  <ListItem key={quotation.id} sx={{ px: 0, py: 1 }}>
                    <ListItemIcon>
                      <Avatar sx={{ width: 32, height: 32, backgroundColor: theme.palette.warning.main }}>
                        <TrendingUp sx={{ fontSize: 18 }} />
                      </Avatar>
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Typography variant="body2" fontWeight="medium">
                          {quotation.customerName}
                        </Typography>
                      }
                      secondary={
                        <Box>
                          <Typography variant="body2" color="text.secondary">
                            ₹{quotation.total.toLocaleString()}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {new Date(quotation.date).toLocaleDateString()}
                          </Typography>
                        </Box>
                      }
                    />
                    <Chip
                      label={quotation.status}
                      size="small"
                      color={quotation.status === 'accepted' ? 'success' : quotation.status === 'sent' ? 'info' : 'default'}
                      variant="outlined"
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Invoices */}
        <Grid item xs={12} lg={4}>
          <Card sx={{ height: 450 }}>
            <CardContent>
              <Box display="flex" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center' }}>
                  <Receipt sx={{ mr: 1, color: theme.palette.info.main }} />
                  Recent Invoices
                </Typography>
                <Button
                  size="small"
                  endIcon={<Visibility />}
                  onClick={() => navigate('/invoices')}
                >
                  View All
                </Button>
              </Box>
              <Divider sx={{ mb: 2 }} />
              
              <List sx={{ maxHeight: 320, overflow: 'auto' }}>
                {recentInvoices.map((invoice) => (
                  <ListItem key={invoice.id} sx={{ px: 0, py: 1 }}>
                    <ListItemIcon>
                      <Avatar sx={{ width: 32, height: 32, backgroundColor: theme.palette.info.main }}>
                        <Receipt sx={{ fontSize: 18 }} />
                      </Avatar>
                    </ListItemIcon>
                    <ListItemText
                      primary={
                        <Typography variant="body2" fontWeight="medium">
                          {invoice.customerName}
                        </Typography>
                      }
                      secondary={
                        <Box>
                          <Typography variant="body2" color="text.secondary">
                            ₹{invoice.total.toLocaleString()} - {invoice.type.toUpperCase()}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            {new Date(invoice.date).toLocaleDateString()}
                          </Typography>
                        </Box>
                      }
                    />
                    <Chip
                      label={invoice.status}
                      size="small"
                      color={invoice.status === 'paid' ? 'success' : invoice.status === 'sent' ? 'info' : 'default'}
                      variant="outlined"
                    />
                  </ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>

        {/* Recent Purchases & System Status */}
        <Grid item xs={12} lg={4}>
          <Grid container spacing={3}>
            {/* Recent Purchases */}
            <Grid item xs={12}>
              <Card sx={{ height: 280 }}>
                <CardContent>
                  <Box display="flex" alignItems="center" justifyContent="space-between" sx={{ mb: 2 }}>
                    <Typography variant="h6" sx={{ display: 'flex', alignItems: 'center' }}>
                      <ShoppingCart sx={{ mr: 1, color: theme.palette.error.main }} />
                      Recent Purchases
                    </Typography>
                    <Button
                      size="small"
                      endIcon={<Visibility />}
                      onClick={() => navigate('/purchases')}
                    >
                      View All
                    </Button>
                  </Box>
                  <Divider sx={{ mb: 2 }} />
                  
                  <List sx={{ maxHeight: 160, overflow: 'auto' }}>
                    {recentPurchases.map((purchase) => (
                      <ListItem key={purchase.id} sx={{ px: 0, py: 1 }}>
                        <ListItemIcon>
                          <Avatar sx={{ width: 32, height: 32, backgroundColor: theme.palette.error.main }}>
                            <ShoppingCart sx={{ fontSize: 18 }} />
                          </Avatar>
                        </ListItemIcon>
                        <ListItemText
                          primary={
                            <Typography variant="body2" fontWeight="medium">
                              {purchase.productName}
                            </Typography>
                          }
                          secondary={
                            <Box>
                              <Typography variant="body2" color="text.secondary">
                                ₹{purchase.amount.toLocaleString()} - {purchase.vendor}
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                {new Date(purchase.date).toLocaleDateString()}
                              </Typography>
                            </Box>
                          }
                        />
                      </ListItem>
                    ))}
                  </List>
                </CardContent>
              </Card>
            </Grid>

            {/* System Status */}
            <Grid item xs={12}>
              <Card sx={{ height: 150, background: 'linear-gradient(135deg, #4caf5015 0%, #4caf5025 100%)' }}>
                <CardContent>
                  <Typography variant="h6" sx={{ mb: 2, display: 'flex', alignItems: 'center' }}>
                    <Business sx={{ mr: 1, color: theme.palette.success.main }} />
                    System Status
                  </Typography>
                  
                  <Box sx={{ mb: 2 }}>
                    <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ mb: 1 }}>
                      <Typography variant="body2">Data Storage</Typography>
                      <Typography variant="body2" color="success.main">98%</Typography>
                    </Box>
                    <LinearProgress
                      variant="determinate"
                      value={98}
                      sx={{
                        height: 6,
                        borderRadius: 3,
                        backgroundColor: 'grey.200',
                        '& .MuiLinearProgress-bar': {
                          backgroundColor: theme.palette.success.main,
                        },
                      }}
                    />
                  </Box>
                  
                  <Box display="flex" justifyContent="space-between" alignItems="center">
                    <Typography variant="body2" color="text.secondary">
                      Last Backup: {today}
                    </Typography>
                    <Chip label="Online" color="success" size="small" />
                  </Box>
                </CardContent>
              </Card>
            </Grid>
          </Grid>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;