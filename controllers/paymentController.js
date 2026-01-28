const Payment = require('../models/Payment');
const Invoice = require('../models/Invoice');

/**
 * @desc    Create payment
 * @route   POST /api/payments
 * @access  Private
 */
exports.createPayment = async (req, res) => {
  try {
    const { invoiceId, amount, method, transactionId } = req.body;

    if (!invoiceId || !amount || !method) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const invoice = await Invoice.findById(invoiceId);

    if (!invoice) {
      return res.status(404).json({ message: 'Invoice not found' });
    }

    const payment = await Payment.create({
      invoice: invoiceId,
      amount,
      method,
      transactionId,
      createdBy: req.user._id
    });

    // Mark invoice as paid if fully paid
    if (amount >= invoice.totalAmount) {
      invoice.status = 'paid';
      invoice.paymentMethod = method;
      invoice.paidAt = new Date();
      await invoice.save();
    }

    res.status(201).json(payment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @desc    Get all payments
 * @route   GET /api/payments
 * @access  Private
 */
exports.getPayments = async (req, res) => {
  try {
    const payments = await Payment.find({ createdBy: req.user._id })
      .populate('invoice', 'invoiceNumber totalAmount')
      .sort({ createdAt: -1 });

    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/**
 * @desc    Get payments by invoice
 * @route   GET /api/payments/invoice/:invoiceId
 * @access  Private
 */
exports.getPaymentsByInvoice = async (req, res) => {
  try {
    const payments = await Payment.find({
      invoice: req.params.invoiceId,
      createdBy: req.user._id
    });

    res.json(payments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
