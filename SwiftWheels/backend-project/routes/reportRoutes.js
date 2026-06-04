const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middleware/authMiddleware');
const { getCustomerRentalReport } = require('../controllers/reportController');

router.get('/customer-rental-report', requireAuth, getCustomerRentalReport);

module.exports = router;
