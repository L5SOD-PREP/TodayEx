const db = require('../config/db');
const bcrypt = require('bcryptjs');
const userQueries = require('../queries/userQueries');

const login = async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ error: 'Username and password are required' });
    }

    const [users] = await db.execute(userQueries.getUserByUsername, [username]);

    if (users.length === 0) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    const user = users[0];
    const isMatch = await bcrypt.compare(password, user.Password);

    if (!isMatch) {
      return res.status(401).json({ error: 'Invalid username or password' });
    }

    req.session.user = {
      UserID: user.UserID,
      Username: user.Username,
      Role: user.Role
    };

    res.json({ message: 'Login successful', user: req.session.user });
  } catch (err) {
    console.error('Login error:', err);
    if (err.code === 'ECONNREFUSED' || err.code === 'ENOTFOUND') {
      return res.status(500).json({ error: 'Database connection failed. Make sure MySQL is running.' });
    }
    if (err.code === 'ER_BAD_DB_ERROR') {
      return res.status(500).json({ error: 'Database "vrs" not found. Run the SQL script first.' });
    }
    if (err.code === 'ER_NO_SUCH_TABLE') {
      return res.status(500).json({ error: 'Tables not found. Run the SQL script first.' });
    }
    res.status(500).json({ error: 'Internal server error. Check server logs for details.' });
  }
};

const logout = (req, res) => {
  req.session.destroy((err) => {
    if (err) {
      return res.status(500).json({ error: 'Failed to logout' });
    }
    res.clearCookie('connect.sid');
    res.json({ message: 'Logout successful' });
  });
};

module.exports = { login, logout };
