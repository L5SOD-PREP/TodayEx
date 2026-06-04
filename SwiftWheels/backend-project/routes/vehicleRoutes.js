const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middleware/authMiddleware');
const {
  getAllVehicles, getVehicleById, createVehicle,
  updateVehicle, deleteVehicle, searchVehicle
} = require('../controllers/vehicleController');

router.get('/', requireAuth, getAllVehicles);
router.get('/search', requireAuth, searchVehicle);
router.get('/:id', requireAuth, getVehicleById);
router.post('/', requireAuth, createVehicle);
router.put('/:id', requireAuth, updateVehicle);
router.delete('/:id', requireAuth, deleteVehicle);

module.exports = router;
