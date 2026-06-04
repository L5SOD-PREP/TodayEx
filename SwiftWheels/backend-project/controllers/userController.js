const db = require('../config/db');
const bcrypt = require('bcryptjs');
const userQueries = require('../queries/userQueries');

const getAllUsers = async (req, res) => {
  try {
    const [users] = await db.execute(userQueries.getAllUsers);
    res.json(users);
  } catch (err) {
    console.error('Error fetching users:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

const createUser = async (req, res) => {
  try {
    const { Username, Password, Role } = req.body;

    if (!Username || !Password || !Role) {
      return res.status(400).json({ error: 'Username, Password, and Role are required' });
    }

    if (!['Admin', 'Employee'].includes(Role)) {
      return res.status(400).json({ error: 'Role must be Admin or Employee' });
    }

    const hash = bcrypt.hashSync(Password, 10);
    await db.execute(userQueries.createUser, [Username, hash, Role]);
    res.status(201).json({ message: 'User created successfully' });
  } catch (err) {
    if (err.code === 'ER_DUP_ENTRY') {
      return res.status(409).json({ error: 'Username already exists' });
    }
    console.error('Error creating user:', err);
    res.status(500).json({ error: 'Internal server error' });
  }
};

module.exports = { getAllUsers, createUser };
