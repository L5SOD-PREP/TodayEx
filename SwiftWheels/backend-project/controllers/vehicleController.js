const db = require('../config/db');
const vehicleQueries = require('../queries/vehicleQueries');

const getAllVehicles = async (req, res) => {
  try {
    const [vehicles] = await db.execute(vehicleQueries.getAllVehicles);
    res.json(vehicles);
  } catch (err) {
    console.error('Error fetching vehicles:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getVehicleById = async (req, res) => {
  try {
    const { id } = req.params;
    const [vehicles] = await db.execute(vehicleQueries.getVehicleById, [id]);
    if (vehicles.length === 0) {
      return res.status(404).json({ error: 'Vehicle not found' });
    }
    res.json(vehicles[0]);
  } catch (err) {
    console.error('Error fetching vehicle:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const createVehicle = async (req, res) => {
  try {
    const { PlateNumber, Brand, Model, Year, VehicleType, Status } = req.body;

    if (!PlateNumber || !Brand || !Model || !Year || !VehicleType) {
      return res.status(400).json({ error: 'PlateNumber, Brand, Model, Year, and VehicleType are required' });
    }

    const vehicleStatus = Status || 'Available';
    const validStatuses = ['Available', 'Reserved', 'Rented', 'Maintenance'];
    if (!validStatuses.includes(vehicleStatus)) {
      return res.status(400).json({ error: 'Invalid status value' });
    }

    const [result] = await db.execute(vehicleQueries.createVehicle, [PlateNumber, Brand, Model, Year, VehicleType, vehicleStatus]);
    res.status(201).json({ message: 'Vehicle created successfully', VehicleID: result.insertId });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Plate number already exists' });
    }
    console.error('Error creating vehicle:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const updateVehicle = async (req, res) => {
  try {
    const { id } = req.params;
    const { PlateNumber, Brand, Model, Year, VehicleType, Status } = req.body;

    if (!PlateNumber || !Brand || !Model || !Year || !VehicleType || !Status) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const validStatuses = ['Available', 'Reserved', 'Rented', 'Maintenance'];
    if (!validStatuses.includes(Status)) {
      return res.status(400).json({ error: 'Invalid status value' });
    }

    const [result] = await db.execute(vehicleQueries.updateVehicle, [PlateNumber, Brand, Model, Year, VehicleType, Status, id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Vehicle not found' });
    }
    res.json({ message: 'Vehicle updated successfully' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Plate number already exists' });
    }
    console.error('Error updating vehicle:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const deleteVehicle = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.execute(vehicleQueries.deleteVehicle, [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Vehicle not found' });
    }
    res.json({ message: 'Vehicle deleted successfully' });
  } catch (err) {
    console.error('Error deleting vehicle:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const searchVehicle = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ error: 'Search query is required' });
    }
    const searchTerm = `%${q}%`;
    const [vehicles] = await db.execute(vehicleQueries.searchVehicle, [searchTerm, searchTerm, searchTerm, searchTerm]);
    res.json(vehicles);
  } catch (err) {
    console.error('Error searching vehicles:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { getAllVehicles, getVehicleById, createVehicle, updateVehicle, deleteVehicle, searchVehicle };
