const express = require('express');
const router = express.Router();
const { requireAuth, requireAdmin } = require('../middleware/authMiddleware');
const { getAllUsers, createUser } = require('../controllers/userController');

router.get('/', requireAuth, getAllUsers);
router.post('/', requireAuth, requireAdmin, createUser);

module.exports = router;
