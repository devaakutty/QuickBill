const express = require('express');
const router = express.Router();
const {
  createPayment,
  getPayments,
  getPaymentsByInvoice
} = require('../controllers/paymentController');
const auth = require('../middlewares/authMiddleware');

router.use(auth);

router.post('/', createPayment);
router.get('/', getPayments);
router.get('/invoice/:invoiceId', getPaymentsByInvoice);

module.exports = router;
