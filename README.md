# Factory Sales & Purchase Management System

A comprehensive factory management system built with React TypeScript frontend and FastAPI Python backend with MySQL database.

## Features

- **Multi-Company Management**: Handle multiple companies with automatic header insertion
- **Customer Order Flow**: Quotations → Performa Invoices → Tax/Export Invoices
- **Product Management**: With standardized units (kg, liter, pieces, etc.)
- **Customer & Vendor Management**: Complete CRUD operations
- **GST Configuration**: Support for 12%, 18%, 28% tax rates
- **Purchase Management**: Track raw materials and vendor purchases
- **PDF Generation**: Professional invoice and quotation templates
- **Email & WhatsApp Integration**: Share documents automatically
- **Comprehensive Reporting**: Sales, purchase, and GST summaries
- **Offline-First Design**: Works on desktop and mobile

## Tech Stack

- **Frontend**: React 18, TypeScript, Tailwind CSS, React Query
- **Backend**: FastAPI, Python 3.8+
- **Database**: MySQL 8.0+
- **PDF Generation**: jsPDF, html2canvas
- **Forms**: React Hook Form with Yup validation

## Quick Start

### Prerequisites

- Node.js 18+ and npm
- Python 3.8+
- MySQL 8.0+

### Frontend Setup

```bash
npm install
npm run dev
```

### Backend Setup

```bash
cd backend
pip install -r requirements.txt

# Copy environment file and configure database
cp .env.example .env
# Edit .env with your MySQL credentials

# Start the FastAPI server
python main.py
```

### Database Setup

Create a MySQL database named `factory_management`. The tables will be created automatically when you start the backend server.

## Project Structure

```
src/
├── components/          # Reusable UI components
├── pages/              # Page components
├── hooks/              # Custom React hooks
├── services/           # API service functions
├── types/              # TypeScript type definitions
└── utils/              # Utility functions

backend/
├── routers/            # FastAPI route handlers
├── models.py           # Pydantic models
├── database.py         # Database connection and setup
└── main.py            # FastAPI application entry point
```

## API Endpoints

- `GET /companies` - List all companies
- `POST /companies` - Create new company
- `PUT /companies/{id}` - Update company
- `DELETE /companies/{id}` - Delete company

Similar CRUD endpoints exist for customers, vendors, products, quotations, invoices, and purchases.

## Development

The system is designed with a modular architecture:

- Each module (companies, products, etc.) is separated into its own files
- Frontend uses React Query for efficient data fetching and caching
- Backend uses FastAPI with async/await for high performance
- Database operations use connection pooling for scalability

## Contributing

1. Keep files under 200 lines for maintainability
2. Use proper TypeScript types throughout
3. Follow the established folder structure
4. Add proper error handling and validation
5. Write clean, readable code with appropriate comments

## License

This project is proprietary software for factory management.