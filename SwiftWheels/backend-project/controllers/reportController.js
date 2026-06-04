const db = require('../config/db');
const reportQueries = require('../queries/reportQueries');

const getCustomerRentalReport = async (req, res) => {
  try {
    const [reports] = await db.execute(reportQueries.customerVehicleRentalReport);
    res.json(reports);
  } catch (err) {
    console.error('Error generating report:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { getCustomerRentalReport };
