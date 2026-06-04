module.exports = {
  getAllVehicles: `SELECT * FROM Vehicle`,

  getVehicleById: `SELECT * FROM Vehicle WHERE VehicleID = ?`,

  createVehicle: `INSERT INTO Vehicle (PlateNumber, Brand, Model, Year, VehicleType, Status) VALUES (?, ?, ?, ?, ?, ?)`,

  updateVehicle: `UPDATE Vehicle SET PlateNumber = ?, Brand = ?, Model = ?, Year = ?, VehicleType = ?, Status = ? WHERE VehicleID = ?`,

  deleteVehicle: `DELETE FROM Vehicle WHERE VehicleID = ?`,

  searchVehicle: `SELECT * FROM Vehicle WHERE PlateNumber LIKE ? OR Brand LIKE ? OR Model LIKE ? OR VehicleType LIKE ?`
};
