const express = require('express');
const router = express.Router();
const { requireAuth } = require('../middleware/authMiddleware');
const {
  getAllReservations, getReservationById, createReservation, approveReservation,
  cancelReservation, convertToRental, returnVehicle, updateReservation, deleteReservation
} = require('../controllers/reservationController');

router.get('/', requireAuth, getAllReservations);
router.get('/:id', requireAuth, getReservationById);
router.post('/', requireAuth, createReservation);
router.put('/:id', requireAuth, updateReservation);
router.put('/:id/approve', requireAuth, approveReservation);
router.put('/:id/cancel', requireAuth, cancelReservation);
router.put('/:id/rent', requireAuth, convertToRental);
router.put('/:id/return', requireAuth, returnVehicle);
router.delete('/:id', requireAuth, deleteReservation);

module.exports = router;
