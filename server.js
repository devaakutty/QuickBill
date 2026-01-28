const express = require('express');
const path = require('path');
const cors = require('cors');
const morgan = require('morgan');

// Import routes
const authRoutes = require('./routes/authRoutes');
const productRoutes = require('./routes/productRoutes');
const customerRoutes = require('./routes/customerRoutes');
const invoiceRoutes = require('./routes/invoiceRoutes');
const paymentRoutes = require('./routes/paymentRoutes');
const expenseRoutes = require('./routes/expenseRoutes');

// Error middleware
const { errorHandler, notFound } = require('./middlewares/errorMiddleware');

const app = express();

// ----------------------
// Middleware
// ----------------------
app.use(express.json());
app.use(cors());
app.use(morgan('dev'));

// Serve uploaded images
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

// ----------------------
// API Routes
// ----------------------
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/customers', customerRoutes);
app.use('/api/invoices', invoiceRoutes);
app.use('/api/payments', paymentRoutes);
app.use('/api/expenses', expenseRoutes);

// ----------------------
// Root route (health check)
// ----------------------
app.get('/', (req, res) => {
  res.send('🚀 QuickBillz API is running');
});

// ----------------------
// 404 and Error handling (must be last)
// ----------------------
app.use(notFound);
app.use(errorHandler);

module.exports = app;
