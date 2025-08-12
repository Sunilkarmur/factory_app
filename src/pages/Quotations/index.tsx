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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton,
  Divider,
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
  RequestQuote,
  Edit,
  Delete,
  AttachMoney,
  People,
  Business,
  Visibility,
  Receipt,
  Send,
  RemoveCircle,
  AddCircle,
  PictureAsPdf,
} from '@mui/icons-material';
import jsPDF from 'jspdf';
import 'jspdf-autotable'
import {Company, Customer, Product, Quotation} from './types'

const Quotations: React.FC = () => {
  const theme = useTheme();
  
  // Mock data
  const mockCustomers: Customer[] = [
    { id: '1', name: 'Rajesh Industries', phone: '+91 9876543210', email: 'rajesh@industries.com', gstin: '27RAJESH1234F1Z5', address: '123 Industrial Area, Mumbai' },
    { id: '2', name: 'Global Exports Ltd', phone: '+91 8765432109', email: 'exports@global.com', gstin: '07GLOBAL5678G2H9', address: '456 Export Zone, Delhi' },
  ];

  const mockCompanies: Company[] = [
    { id: '1', name: 'ABC Manufacturing Ltd.', address: '123 Industrial Area, Mumbai', gstin: '27ABCDE1234F1Z5', email: 'contact@abcmfg.com', contactNumber: '+91 9876543210' },
    { id: '2', name: 'XYZ Industries Pvt. Ltd.', address: '456 Business Park, Delhi', gstin: '07XYZAB5678G2H9', email: 'info@xyzind.com', contactNumber: '+91 8765432109' },
  ];

  const mockProducts: Product[] = [
    { id: '1', name: 'Steel Rod 12mm', code: 'SR-12MM-001', unitPrice: 850, unitType: 'pieces' },
    { id: '2', name: 'Aluminum Sheet 4x8', code: 'AS-4X8-002', unitPrice: 1200, unitType: 'pieces' },
    { id: '3', name: 'Copper Wire Bundle', code: 'CW-BUNDLE-003', unitPrice: 2500, unitType: 'roll' },
  ];

  const [quotations, setQuotations] = useState<Quotation[]>([
    {
      id: '1',
      customerId: '1',
      customer: mockCustomers[0],
      companyId: '1',
      company: mockCompanies[0],
      items: [
        {
          productId: '1',
          product: mockProducts[0],
          quantity: 10,
          price: 850,
          subtotal: 8500
        }
      ],
      gstRate: 18,
      subtotal: 8500,
      gstAmount: 1530,
      total: 10030,
      status: 'sent',
      createdAt: '2024-01-15T00:00:00.000Z',
      updatedAt: '2024-01-15T00:00:00.000Z'
    }
  ]);
  
  const [open, setOpen] = useState(false);
  const [editingQuotation, setEditingQuotation] = useState<Quotation | null>(null);
  const [viewingQuotation, setViewingQuotation] = useState<Quotation | null>(null);
  const [viewDialogOpen, setViewDialogOpen] = useState(false);
  const [snackbar, setSnackbar] = useState({ open: false, message: '', severity: 'success' as 'success' | 'error' });
  
  const [formData, setFormData] = useState({
    customerId: '',
    companyId: '',
    gstRate: 18,
    items: [] as Array<{
      productId: string;
      quantity: number;
      price: number;
    }>
  });

  const calculateTotals = (items: Array<{ quantity: number; price: number }>, gstRate: number) => {
    const subtotal = items.reduce((sum, item) => sum + (item.quantity * item.price), 0);
    const gstAmount = (subtotal * gstRate) / 100;
    const total = subtotal + gstAmount;
    return { subtotal, gstAmount, total };
  };

  const addQuotation = (quotationData: any) => {
    const customer = mockCustomers.find(c => c.id === quotationData.customerId);
    const company = mockCompanies.find(c => c.id === quotationData.companyId);
    
    if (!customer || !company) return;

    const items = quotationData.items.map((item: any) => {
      const product = mockProducts.find(p => p.id === item.productId);
      return {
        productId: item.productId,
        product: product!,
        quantity: item.quantity,
        price: item.price,
        subtotal: item.quantity * item.price
      };
    });

    const { subtotal, gstAmount, total } = calculateTotals(quotationData.items, quotationData.gstRate);

    const newQuotation: Quotation = {
      id: Date.now().toString(),
      customerId: quotationData.customerId,
      customer,
      companyId: quotationData.companyId,
      company,
      items,
      gstRate: quotationData.gstRate,
      subtotal,
      gstAmount,
      total,
      status: 'draft',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    setQuotations(prev => [...prev, newQuotation]);
    setSnackbar({ open: true, message: 'Quotation created successfully!', severity: 'success' });
  };

  const updateQuotation = (id: string, updates: Partial<Quotation>) => {
    setQuotations(prev => prev.map(quotation => 
      quotation.id === id ? { ...quotation, ...updates, updatedAt: new Date().toISOString() } : quotation
    ));
    setSnackbar({ open: true, message: 'Quotation updated successfully!', severity: 'success' });
  };

  const deleteQuotation = (id: string) => {
    setQuotations(prev => prev.filter(quotation => quotation.id !== id));
    setSnackbar({ open: true, message: 'Quotation deleted successfully!', severity: 'success' });
  };

  const handleOpen = (quotation?: Quotation) => {
    if (quotation) {
      setEditingQuotation(quotation);
      setFormData({
        customerId: quotation.customerId,
        companyId: quotation.companyId,
        gstRate: quotation.gstRate,
        items: quotation.items.map(item => ({
          productId: item.productId,
          quantity: item.quantity,
          price: item.price
        }))
      });
    } else {
      setEditingQuotation(null);
      setFormData({
        customerId: '',
        companyId: '',
        gstRate: 18,
        items: [{ productId: '', quantity: 1, price: 0 }]
      });
    }
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    setEditingQuotation(null);
  };

  const handleSubmit = () => {
    if (editingQuotation) {
      // Update logic would go here
    } else {
      addQuotation(formData);
    }
    handleClose();
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Are you sure you want to delete this quotation?')) {
      deleteQuotation(id);
    }
  };

  const handleView = (quotation: Quotation) => {
    setViewingQuotation(quotation);
    setViewDialogOpen(true);
  };

  const addItem = () => {
    setFormData({
      ...formData,
      items: [...formData.items, { productId: '', quantity: 1, price: 0 }]
    });
  };

  const removeItem = (index: number) => {
    setFormData({
      ...formData,
      items: formData.items.filter((_, i) => i !== index)
    });
  };

  const updateItem = (index: number, field: string, value: any) => {
    const updatedItems = [...formData.items];
    updatedItems[index] = { ...updatedItems[index], [field]: value };
    
    if (field === 'productId') {
      const product = mockProducts.find(p => p.id === value);
      if (product) {
        updatedItems[index].price = product.unitPrice;
      }
    }
    
    setFormData({ ...formData, items: updatedItems });
  };

  const generateInvoice = (quotation: Quotation) => {
    const doc = new jsPDF();
    
    // Company Logo and Header
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('INDUCTOCONCAST', 20, 20);
    doc.text('ENGINEERS PVT. LTD.', 20, 28);
    
    // Company Details
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text('TF-39,SILVER PLAZA,NAVJIVAN MILL ROAD,', 20, 35);
    doc.text('GANDHINAGAR,GUJARAT 382721,INDIA', 20, 40);
    doc.text('info.icepvtltd@gmail.com', 20, 45);
    doc.text('Contact No +91-99242 57892', 20, 50);
    
    // Invoice Title
    doc.setFontSize(18);
    doc.setFont('helvetica', 'bold');
    doc.text('PROFORMA INVOICE', 105, 25, { align: 'center' });
    
    // Invoice Details Box
    doc.rect(140, 15, 50, 25);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'normal');
    doc.text('Date', 142, 22);
    doc.text(new Date().toLocaleDateString('en-GB'), 165, 22);
    doc.text('Proforma Invoice No:', 142, 28);
    doc.text(`ICEPL/PI/2025/${quotation.id.slice(-3)}`, 142, 33);
    doc.text("Exporter's Ref.", 142, 38);
    doc.text('AAHCI3108H', 165, 38);
    
    // Exporter Section
    doc.rect(20, 55, 85, 35);
    doc.setFont('helvetica', 'bold');
    doc.text('Exporter', 22, 62);
    doc.setFont('helvetica', 'normal');
    doc.text('INDUCTOCONCAST ENGINEERS PRIVATE LIMITED', 22, 68);
    doc.text(quotation.company.address, 22, 73);
    doc.text(quotation.company.email, 22, 78);
    doc.text(quotation.company.contactNumber, 22, 83);
    
    // Consignee Section
    doc.rect(105, 55, 85, 35);
    doc.setFont('helvetica', 'bold');
    doc.text('Consignee', 107, 62);
    doc.setFont('helvetica', 'normal');
    const consigneeName = doc.splitTextToSize(quotation.customer.name, 80);
    doc.text(consigneeName, 107, 68);
    const consigneeAddress = doc.splitTextToSize(quotation.customer.address, 80);
    doc.text(consigneeAddress, 107, 75);
    doc.text(quotation.customer.email, 107, 82);
    doc.text(quotation.customer.phone, 107, 87);
    
    // Documentation Section
    doc.rect(105, 90, 85, 25);
    doc.setFont('helvetica', 'bold');
    doc.text('Documentation Provided', 107, 97);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    doc.text('☑ Commercial Invoice', 107, 103);
    doc.text('☑ Bill of Lading', 107, 107);
    doc.text('☑ Packing List', 107, 111);
    
    // Shipping Details
    doc.rect(20, 90, 85, 25);
    doc.setFontSize(9);
    doc.setFont('helvetica', 'bold');
    doc.text("Buyer's Order No.", 22, 97);
    doc.text('Pre-carriage', 22, 103);
    doc.text('Vessel & Voyage No.', 22, 109);
    doc.setFont('helvetica', 'normal');
    doc.text('ICEPL/ELEC/21', 55, 97);
    doc.text('By Road', 55, 103);
    doc.text('Port of Loading', 55, 109);
    
    // Items Table Header
    const startY = 120;
    doc.rect(20, startY, 170, 10);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9);
    doc.text('Sr.No', 22, startY + 7);
    doc.text('Description of Goods', 35, startY + 7);
    doc.text('HSN', 110, startY + 7);
    doc.text('Quantity', 125, startY + 7);
    doc.text('Unit', 145, startY + 7);
    doc.text('Rate (USD)', 155, startY + 7);
    doc.text('Amount', 175, startY + 7);
    doc.text('(USD)', 175, startY + 10);
    
    // Items Table Content
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    let currentY = startY + 15;
    
    quotation.items.forEach((item, index) => {
      doc.rect(20, currentY - 5, 170, 10);
      doc.text((index + 1).toString(), 22, currentY);
      
      // Product name with wrapping
      const productName = doc.splitTextToSize(item.product.name, 70);
      doc.text(productName, 25, currentY);
      
      // HSN Code (using product code)
      doc.text(item.product.code, 110, currentY);
      
      // Quantity
      doc.text(item.quantity.toString(), 125, currentY);
      
      // Unit
      doc.text(item.product.unitType.toUpperCase(), 145, currentY);
      
      // Rate
      doc.text(item.price.toFixed(2), 155, currentY);
      
      // Amount
      doc.text(item.subtotal.toFixed(2), 175, currentY);
      
      currentY += 15;
    });
    
    // Add empty rows to match the format
    for (let i = quotation.items.length; i < 10; i++) {
      doc.rect(20, currentY - 5, 170, 10);
      currentY += 15;
    }
    
    // Sea Freight Charges
    const seaFreight = 225.00;
    doc.setFont('helvetica', 'bold');
    doc.text('Sea Freight Charges Extra', 140, currentY);
    doc.text('$', 165, currentY);
    doc.text(seaFreight.toFixed(2), 175, currentY);
    
    // Total Invoice Value
    const totalValue = quotation.total + seaFreight;
    currentY += 10;
    doc.text('Total Invoice Value', 140, currentY);
    doc.text('$', 165, currentY);
    doc.text(totalValue.toFixed(2), 175, currentY);
    
    // Total in Words
    currentY += 15;
    doc.rect(20, currentY - 5, 170, 15);
    doc.setFont('helvetica', 'bold');
    doc.text('Total Invoice Value (In Words)', 22, currentY);
    doc.setFont('helvetica', 'normal');
    doc.text('Four Thousand One Hundred Seventy Eight Dollars and No Cents', 22, currentY + 7);
    
    // Terms & Conditions
    currentY += 25;
    doc.setFont('helvetica', 'bold');
    doc.text('TERMS & CONDITIONS', 105, currentY, { align: 'center' });
    
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8);
    currentY += 8;
    
    const terms = [
      '• Price Basis: FOB Mundra Port, India.',
      '• Validity: 30 Days from date of Issue',
      '• Delivery: 45 Days after receipt of advance & PO (Excluding Holidays)',
      '• Packing: Export-worthy seaworthy packing'
    ];
    
    const rightTerms = [
      '• Payment: 50% advance, balance before release of shipping',
      '  documents (BL copy will be shared only after full payment)',
      '• Inspection: Internal QC, third-party at buyer\'s cost',
      '• Insurance: Buyer\'s responsibility'
    ];
    
    terms.forEach((term, index) => {
      doc.text(term, 22, currentY + (index * 5));
    });
    
    rightTerms.forEach((term, index) => {
      doc.text(term, 110, currentY + (index * 5));
    });
    
    // Bank Information
    currentY += 35;
    doc.rect(20, currentY - 5, 170, 25);
    doc.setFont('helvetica', 'bold');
    doc.text('BANK INFORMATION', 22, currentY);
    
    doc.setFont('helvetica', 'normal');
    doc.text('COMPANY NAME: INDUCTOCONCAST ENGINEERS PRIVATE LIMITED', 22, currentY + 7);
    doc.text('BANK NAME: ICICI BANK LTD', 22, currentY + 12);
    doc.text('A/C No (CA): 137105001711', 22, currentY + 17);
    doc.text('IFSC CODE: ICIC0001371', 22, currentY + 22);
    doc.text('SWIFT CODE: ICICINBBCTS', 100, currentY + 22);
    
    doc.text('Currency: USD', 140, currentY + 7);
    doc.text('Bank Country: India', 140, currentY + 12);
    
    // Declaration
    currentY += 35;
    doc.setFont('helvetica', 'bold');
    doc.text('Declaration:', 22, currentY);
    doc.setFont('helvetica', 'normal');
    doc.text('"We hereby declare that the goods mentioned in this invoice are of Indian', 22, currentY + 7);
    doc.text('origin. Values are true and correct to the best of our knowledge."', 22, currentY + 12);
    
    // Signature
    doc.text('For. Inductoconcast Engineers Private Limited', 140, currentY + 7);
    doc.text('Authorized Signatory', 140, currentY + 20);
    
    // Save PDF
    doc.save(`Proforma_Invoice_${quotation.id}.pdf`);
    setSnackbar({ open: true, message: 'Proforma Invoice PDF generated successfully!', severity: 'success' });
  };

  const sendQuotation = (quotation: Quotation) => {
    updateQuotation(quotation.id, { status: 'sent' });
    setSnackbar({ open: true, message: 'Quotation sent successfully!', severity: 'success' });
  };

  const columns: GridColDef[] = [
    {
      field: 'id',
      headerName: 'Quote #',
      width: 100,
      renderCell: (params) => (
        <Typography variant="body2" fontWeight="medium" fontFamily="monospace">
          Q-{params.value.slice(-4)}
        </Typography>
      ),
    },
    {
      field: 'customer',
      headerName: 'Customer',
      flex: 1,
      minWidth: 200,
      renderCell: (params) => (
        <Box display="flex" alignItems="center">
          <People color="primary" sx={{ mr: 1, fontSize: 20 }} />
          <Typography variant="body2" fontWeight="medium">
            {params.value.name}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'company',
      headerName: 'Company',
      flex: 1,
      minWidth: 200,
      renderCell: (params) => (
        <Box display="flex" alignItems="center">
          <Business color="action" sx={{ mr: 1, fontSize: 16 }} />
          <Typography variant="body2" color="text.secondary">
            {params.value.name}
          </Typography>
        </Box>
      ),
    },
    {
      field: 'total',
      headerName: 'Total Amount',
      width: 150,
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
      field: 'gstRate',
      headerName: 'GST',
      width: 80,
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
      field: 'status',
      headerName: 'Status',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value.toUpperCase()}
          color={
            params.value === 'accepted' ? 'success' :
            params.value === 'sent' ? 'info' :
            params.value === 'rejected' ? 'error' : 'default'
          }
          variant="outlined"
          size="small"
        />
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
      width: 150,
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
          icon={<Receipt />}
          label="Generate Invoice"
          onClick={() => generateInvoice(params.row)}
          color="error"
        />,
        <GridActionsCellItem
          icon={<Send />}
          label="Send"
          onClick={() => sendQuotation(params.row)}
          color="secondary"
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

  const { subtotal, gstAmount, total } = calculateTotals(formData.items, formData.gstRate);

  return (
    <Box>
      {/* Header Section */}
      <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ mb: 4 }}>
        <Box>
          <Typography variant="h4" sx={{ fontWeight: 'bold', color: theme.palette.primary.main, mb: 1 }}>
            Quotation Management
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Create and manage quotations for your customers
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
          Create Quotation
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
                  {quotations.length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Quotations
                </Typography>
              </Box>
              <RequestQuote sx={{ fontSize: 40, color: theme.palette.primary.main, opacity: 0.7 }} />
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
                  {quotations.filter(q => q.status === 'accepted').length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Accepted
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
              background: 'linear-gradient(135deg, #2196f315 0%, #2196f325 100%)',
              border: `1px solid ${theme.palette.info.main}30`,
            }}
          >
            <Box display="flex" alignItems="center" justifyContent="space-between">
              <Box>
                <Typography variant="h4" fontWeight="bold" color="info.main">
                  {quotations.filter(q => q.status === 'sent').length}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Sent
                </Typography>
              </Box>
              <Send sx={{ fontSize: 40, color: theme.palette.info.main, opacity: 0.7 }} />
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
                  ₹{quotations.reduce((sum, q) => sum + q.total, 0).toLocaleString()}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  Total Value
                </Typography>
              </Box>
              <RequestQuote sx={{ fontSize: 40, color: theme.palette.warning.main, opacity: 0.7 }} />
            </Box>
          </Paper>
        </Grid>
      </Grid>

      {/* DataGrid */}
      <Paper sx={{ height: 600, width: '100%' }}>
        <DataGrid
          rows={quotations}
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

      {/* Create/Edit Dialog */}
      <Dialog open={open} onClose={handleClose} maxWidth="lg" fullWidth>
        <DialogTitle sx={{ pb: 1 }}>
          <Typography variant="h6" component="div">
            {editingQuotation ? 'Edit Quotation' : 'Create New Quotation'}
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {editingQuotation ? 'Update quotation details' : 'Enter quotation information'}
          </Typography>
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={3} sx={{ mt: 1 }}>
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth required>
                <InputLabel>Customer</InputLabel>
                <Select
                  value={formData.customerId}
                  label="Customer"
                  onChange={(e) => setFormData({ ...formData, customerId: e.target.value })}
                >
                  {mockCustomers.map((customer) => (
                    <MenuItem key={customer.id} value={customer.id}>
                      {customer.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>
            
            <Grid item xs={12} sm={6}>
              <FormControl fullWidth required>
                <InputLabel>Company</InputLabel>
                <Select
                  value={formData.companyId}
                  label="Company"
                  onChange={(e) => setFormData({ ...formData, companyId: e.target.value })}
                >
                  {mockCompanies.map((company) => (
                    <MenuItem key={company.id} value={company.id}>
                      {company.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6}>
              <FormControl fullWidth required>
                <InputLabel>GST Rate</InputLabel>
                <Select
                  value={formData.gstRate}
                  label="GST Rate"
                  onChange={(e) => setFormData({ ...formData, gstRate: e.target.value as number })}
                >
                  <MenuItem value={12}>12%</MenuItem>
                  <MenuItem value={18}>18%</MenuItem>
                  <MenuItem value={28}>28%</MenuItem>
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12}>
              <Box display="flex" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
                <Typography variant="h6">Items</Typography>
                <Button
                  startIcon={<AddCircle />}
                  onClick={addItem}
                  variant="outlined"
                  size="small"
                >
                  Add Item
                </Button>
              </Box>
              
              <TableContainer component={Paper} variant="outlined">
                <Table>
                  <TableHead>
                    <TableRow>
                      <TableCell>Product</TableCell>
                      <TableCell>Quantity</TableCell>
                      <TableCell>Price</TableCell>
                      <TableCell>Subtotal</TableCell>
                      <TableCell>Actions</TableCell>
                    </TableRow>
                  </TableHead>
                  <TableBody>
                    {formData.items.map((item, index) => (
                      <TableRow key={index}>
                        <TableCell>
                          <FormControl fullWidth size="small">
                            <Select
                              value={item.productId}
                              onChange={(e) => updateItem(index, 'productId', e.target.value)}
                            >
                              {mockProducts.map((product) => (
                                <MenuItem key={product.id} value={product.id}>
                                  {product.name} ({product.code})
                                </MenuItem>
                              ))}
                            </Select>
                          </FormControl>
                        </TableCell>
                        <TableCell>
                          <TextField
                            type="number"
                            size="small"
                            value={item.quantity}
                            onChange={(e) => updateItem(index, 'quantity', parseInt(e.target.value) || 0)}
                            sx={{ width: 80 }}
                          />
                        </TableCell>
                        <TableCell>
                          <TextField
                            type="number"
                            size="small"
                            value={item.price}
                            onChange={(e) => updateItem(index, 'price', parseFloat(e.target.value) || 0)}
                            sx={{ width: 100 }}
                          />
                        </TableCell>
                        <TableCell>
                          <Typography variant="body2" fontWeight="medium">
                            ₹{(item.quantity * item.price).toLocaleString()}
                          </Typography>
                        </TableCell>
                        <TableCell>
                          <IconButton
                            color="error"
                            size="small"
                            onClick={() => removeItem(index)}
                            disabled={formData.items.length === 1}
                          >
                            <RemoveCircle />
                          </IconButton>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </TableContainer>
            </Grid>

            <Grid item xs={12}>
              <Divider sx={{ my: 2 }} />
              <Box sx={{ textAlign: 'right' }}>
                <Typography variant="body1">
                  Subtotal: <strong>₹{subtotal.toLocaleString()}</strong>
                </Typography>
                <Typography variant="body1">
                  GST ({formData.gstRate}%): <strong>₹{gstAmount.toLocaleString()}</strong>
                </Typography>
                <Typography variant="h6" color="primary">
                  Total: <strong>₹{total.toLocaleString()}</strong>
                </Typography>
              </Box>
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
            disabled={!formData.customerId || !formData.companyId || formData.items.length === 0}
            sx={{
              background: 'linear-gradient(135deg, #1976d2 0%, #1565c0 100%)',
              '&:hover': {
                background: 'linear-gradient(135deg, #1565c0 0%, #0d47a1 100%)',
              },
            }}
          >
            {editingQuotation ? 'Update Quotation' : 'Create Quotation'}
          </Button>
        </DialogActions>
      </Dialog>

      {/* View Dialog */}
      <Dialog open={viewDialogOpen} onClose={() => setViewDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          <Typography variant="h6" component="div">
            Quotation Details
          </Typography>
        </DialogTitle>
        <DialogContent>
          {viewingQuotation && (
            <Box sx={{ pt: 2 }}>
              <Grid container spacing={3}>
                <Grid item xs={12} sm={6}>
                  <Typography variant="subtitle2" color="text.secondary">Customer</Typography>
                  <Typography variant="body1" fontWeight="medium">{viewingQuotation.customer.name}</Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Typography variant="subtitle2" color="text.secondary">Company</Typography>
                  <Typography variant="body1" fontWeight="medium">{viewingQuotation.company.name}</Typography>
                </Grid>
                <Grid item xs={12}>
                  <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 1 }}>Items</Typography>
                  <TableContainer component={Paper} variant="outlined">
                    <Table size="small">
                      <TableHead>
                        <TableRow>
                          <TableCell>Product</TableCell>
                          <TableCell>Quantity</TableCell>
                          <TableCell>Price</TableCell>
                          <TableCell>Subtotal</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {viewingQuotation.items.map((item, index) => (
                          <TableRow key={index}>
                            <TableCell>{item.product.name}</TableCell>
                            <TableCell>{item.quantity} {item.product.unitType}</TableCell>
                            <TableCell>₹{item.price.toLocaleString()}</TableCell>
                            <TableCell>₹{item.subtotal.toLocaleString()}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </Grid>
                <Grid item xs={12}>
                  <Box sx={{ textAlign: 'right', mt: 2 }}>
                    <Typography variant="body1">Subtotal: ₹{viewingQuotation.subtotal.toLocaleString()}</Typography>
                    <Typography variant="body1">GST ({viewingQuotation.gstRate}%): ₹{viewingQuotation.gstAmount.toLocaleString()}</Typography>
                    <Typography variant="h6" color="primary">Total: ₹{viewingQuotation.total.toLocaleString()}</Typography>
                  </Box>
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
              if (viewingQuotation) generateInvoice(viewingQuotation);
            }}
            variant="contained"
            startIcon={<PictureAsPdf />}
            color="error"
          >
            Generate PDF Invoice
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

export default Quotations;