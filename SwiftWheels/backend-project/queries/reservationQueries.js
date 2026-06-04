module.exports = {
  getAllReservations: `SELECT * FROM ReservationRental`,

  getReservationById: `SELECT * FROM ReservationRental WHERE ReservationID = ?`,

  createReservation: `INSERT INTO ReservationRental (CustomerID, VehicleID, UserID, ReservationDate, StartDate, EndDate, ReservationStatus) VALUES (?, ?, ?, CURDATE(), ?, ?, 'Pending')`,

  updateReservation: `UPDATE ReservationRental SET CustomerID = ?, VehicleID = ?, StartDate = ?, EndDate = ? WHERE ReservationID = ?`,

  approveReservation: `UPDATE ReservationRental SET ReservationStatus = 'Approved' WHERE ReservationID = ? AND ReservationStatus = 'Pending'`,

  cancelReservation: `UPDATE ReservationRental SET ReservationStatus = 'Cancelled', RentalStatus = 'Cancelled' WHERE ReservationID = ? AND ReservationStatus IN ('Pending', 'Approved')`,

  convertToRental: `UPDATE ReservationRental SET RentalDate = CURDATE(), RentalStatus = 'Active', RentalFee = ? WHERE ReservationID = ? AND ReservationStatus = 'Approved'`,

  returnVehicle: `UPDATE ReservationRental SET ReturnDate = CURDATE(), RentalStatus = 'Completed' WHERE ReservationID = ? AND RentalStatus = 'Active'`,

  deleteReservation: `DELETE FROM ReservationRental WHERE ReservationID = ?`,

  updateVehicleStatus: `UPDATE Vehicle SET Status = ? WHERE VehicleID = ?`,

  getReservationByVehicle: `SELECT * FROM ReservationRental WHERE VehicleID = ? AND ReservationStatus IN ('Pending', 'Approved') AND RentalStatus IS NULL`,

  getActiveRentalByVehicle: `SELECT * FROM ReservationRental WHERE VehicleID = ? AND RentalStatus = 'Active'`
};
