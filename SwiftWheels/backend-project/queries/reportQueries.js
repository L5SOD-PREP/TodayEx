module.exports = {
  customerVehicleRentalReport: `
    SELECT
      c.FullName AS CustomerName,
      c.NationalID,
      c.Phone AS CustomerPhone,
      v.PlateNumber,
      v.Brand,
      v.Model,
      v.Year,
      v.VehicleType,
      r.ReservationDate,
      r.StartDate,
      r.EndDate,
      r.ReservationStatus,
      r.RentalDate,
      r.ReturnDate,
      r.RentalFee,
      r.RentalStatus
    FROM ReservationRental r
    JOIN Customer c ON r.CustomerID = c.CustomerID
    JOIN Vehicle v ON r.VehicleID = v.VehicleID
    ORDER BY r.ReservationDate DESC
  `
};
