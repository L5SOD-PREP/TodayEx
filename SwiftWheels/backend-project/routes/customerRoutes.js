const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middleware/authMiddleware');
const {
  getAllCustomers, getCustomerById, createCustomer,
  updateCustomer, deleteCustomer, searchCustomer
} = require('../controllers/customerController');

router.get('/', requireAuth, getAllCustomers);
router.get('/search', requireAuth, searchCustomer);
router.get('/:id', requireAuth, getCustomerById);
router.post('/', requireAuth, createCustomer);
router.put('/:id', requireAuth, updateCustomer);
router.delete('/:id', requireAuth, deleteCustomer);

module.exports = router;
