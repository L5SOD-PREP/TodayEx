const db = require('../config/db');
const customerQueries = require('../queries/customerQueries');

const getAllCustomers = async (req, res) => {
  try {
    const [customers] = await db.execute(customerQueries.getAllCustomers);
    res.json(customers);
  } catch (err) {
    console.error('Error fetching customers:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const getCustomerById = async (req, res) => {
  try {
    const { id } = req.params;
    const [customers] = await db.execute(customerQueries.getCustomerById, [id]);
    if (customers.length === 0) {
      return res.status(404).json({ error: 'Customer not found' });
    }
    res.json(customers[0]);
  } catch (err) {
    console.error('Error fetching customer:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const createCustomer = async (req, res) => {
  try {
    const { FullName, NationalID, Phone, Email } = req.body;

    if (!FullName || !NationalID || !Phone || !Email) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const [result] = await db.execute(customerQueries.createCustomer, [FullName, NationalID, Phone, Email]);
    res.status(201).json({ message: 'Customer created successfully', CustomerID: result.insertId });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'National ID already exists' });
    }
    console.error('Error creating customer:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const updateCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const { FullName, NationalID, Phone, Email } = req.body;

    if (!FullName || !NationalID || !Phone || !Email) {
      return res.status(400).json({ error: 'All fields are required' });
    }

    const [result] = await db.execute(customerQueries.updateCustomer, [FullName, NationalID, Phone, Email, id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Customer not found' });
    }
    res.json({ message: 'Customer updated successfully' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'National ID already exists' });
    }
    console.error('Error updating customer:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const deleteCustomer = async (req, res) => {
  try {
    const { id } = req.params;
    const [result] = await db.execute(customerQueries.deleteCustomer, [id]);
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: 'Customer not found' });
    }
    res.json({ message: 'Customer deleted successfully' });
  } catch (err) {
    console.error('Error deleting customer:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const searchCustomer = async (req, res) => {
  try {
    const { q } = req.query;
    if (!q) {
      return res.status(400).json({ error: 'Search query is required' });
    }
    const searchTerm = `%${q}%`;
    const [customers] = await db.execute(customerQueries.searchCustomer, [searchTerm, searchTerm, searchTerm, searchTerm]);
    res.json(customers);
  } catch (err) {
    console.error('Error searching customers:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { getAllCustomers, getCustomerById, createCustomer, updateCustomer, deleteCustomer, searchCustomer };
