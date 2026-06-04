const db = require('../config/db');
const reservationQueries = require('../queries/reservationQueries');

const getAllReservations = async (req, res) => {
  try {
    const [reservations] = await db.execute(reservationQueries.getAllReservations);
    res.json(reservations);
  } catch (err) {
    console.error('Error fetching reservations:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getReservationById = async (req, res) => {
  try {
    const { id } = req.params;
    const [reservations] = await db.execute(reservationQueries.getReservationById, [id]);
    if (reservations.length === 0) {
      return res.status(404).json({ error: 'Reservation not found' });
    }
    res.json(reservations[0]);
  } catch (err) {
    console.error('Error fetching reservation:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const createReservation = async (req, res) => {
  try {
    const { CustomerID, VehicleID, StartDate, EndDate } = req.body;
    const UserID = req.session.user.UserID;

    if (!CustomerID || !VehicleID || !StartDate || !EndDate) {
      return res.status(400).json({ error: 'CustomerID, VehicleID, StartDate, and EndDate are required' });
    }

    const [vehicles] = await db.execute('SELECT * FROM Vehicle WHERE VehicleID = ?', [VehicleID]);
    if (vehicles.length === 0) {
      return res.status(404).json({ error: 'Vehicle not found' });
    }

    const vehicle = vehicles[0];
    if (vehicle.Status !== 'Available') {
      return res.status(400).json({ error: 'Vehicle is not available for reservation' });
    }

    await db.execute(reservationQueries.createReservation, [CustomerID, VehicleID, UserID, StartDate, EndDate]);
    await db.execute(reservationQueries.updateVehicleStatus, ['Reserved', VehicleID]);

    res.status(201).json({ message: 'Reservation created successfully' });
  } catch (err) {
    console.error('Error creating reservation:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const approveReservation = async (req, res) => {
  try {
    const { id } = req.params;

    const [reservations] = await db.execute(reservationQueries.getReservationById, [id]);
    if (reservations.length === 0) {
      return res.status(404).json({ error: 'Reservation not found' });
    }

    const [result] = await db.execute(reservationQueries.approveReservation, [id]);
    if (result.affectedRows === 0) {
      return res.status(400).json({ error: 'Reservation cannot be approved. It may not be in Pending status.' });
    }

    res.json({ message: 'Reservation approved successfully' });
  } catch (err) {
    console.error('Error approving reservation:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const cancelReservation = async (req, res) => {
  try {
    const { id } = req.params;

    const [reservations] = await db.execute(reservationQueries.getReservationById, [id]);
    if (reservations.length === 0) {
      return res.status(404).json({ error: 'Reservation not found' });
    }

    const reservation = reservations[0];

    const [result] = await db.execute(reservationQueries.cancelReservation, [id]);
    if (result.affectedRows === 0) {
      return res.status(400).json({ error: 'Reservation cannot be cancelled. It may already be completed or cancelled.' });
    }

    await db.execute(reservationQueries.updateVehicleStatus, ['Available', reservation.VehicleID]);

    res.json({ message: 'Reservation cancelled successfully' });
  } catch (err) {
    console.error('Error cancelling reservation:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const convertToRental = async (req, res) => {
  try {
    const { id } = req.params;
    const { RentalFee } = req.body;

    if (!RentalFee || RentalFee <= 0) {
      return res.status(400).json({ error: 'Valid RentalFee is required' });
    }

    const [reservations] = await db.execute(reservationQueries.getReservationById, [id]);
    if (reservations.length === 0) {
      return res.status(404).json({ error: 'Reservation not found' });
    }

    const [result] = await db.execute(reservationQueries.convertToRental, [RentalFee, id]);
    if (result.affectedRows === 0) {
      return res.status(400).json({ error: 'Reservation cannot be converted to rental. It must be Approved first.' });
    }

    await db.execute(reservationQueries.updateVehicleStatus, ['Rented', reservations[0].VehicleID]);

    res.json({ message: 'Vehicle rented successfully' });
  } catch (err) {
    console.error('Error converting to rental:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const returnVehicle = async (req, res) => {
  try {
    const { id } = req.params;

    const [reservations] = await db.execute(reservationQueries.getReservationById, [id]);
    if (reservations.length === 0) {
      return res.status(404).json({ error: 'Reservation not found' });
    }

    const [result] = await db.execute(reservationQueries.returnVehicle, [id]);
    if (result.affectedRows === 0) {
      return res.status(400).json({ error: 'Vehicle cannot be returned. It may not be in Active rental status.' });
    }

    await db.execute(reservationQueries.updateVehicleStatus, ['Available', reservations[0].VehicleID]);

    res.json({ message: 'Vehicle returned successfully' });
  } catch (err) {
    console.error('Error returning vehicle:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const updateReservation = async (req, res) => {
  try {
    const { id } = req.params;
    const { CustomerID, VehicleID, StartDate, EndDate } = req.body;

    if (!CustomerID || !VehicleID || !StartDate || !EndDate) {
      return res.status(400).json({ error: 'CustomerID, VehicleID, StartDate, and EndDate are required' });
    }

    const [result] = await db.execute(reservationQueries.updateReservation, [CustomerID, VehicleID, StartDate, EndDate, id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Reservation not found' });
    }
    res.json({ message: 'Reservation updated successfully' });
  } catch (err) {
    console.error('Error updating reservation:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const deleteReservation = async (req, res) => {
  try {
    const { id } = req.params;

    const [reservations] = await db.execute(reservationQueries.getReservationById, [id]);
    if (reservations.length === 0) {
      return res.status(404).json({ error: 'Reservation not found' });
    }

    const reservation = reservations[0];
    if (reservation.ReservationStatus === 'Pending' || reservation.ReservationStatus === 'Approved') {
      await db.execute(reservationQueries.updateVehicleStatus, ['Available', reservation.VehicleID]);
    }

    await db.execute(reservationQueries.deleteReservation, [id]);
    res.json({ message: 'Reservation deleted successfully' });
  } catch (err) {
    console.error('Error deleting reservation:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = {
  getAllReservations, getReservationById, createReservation, approveReservation,
  cancelReservation, convertToRental, returnVehicle, updateReservation, deleteReservation
};
