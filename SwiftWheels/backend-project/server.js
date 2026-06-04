const app = require('./app');
const db = require('./config/db');
const bcrypt = require('bcryptjs');

const PORT = process.env.PORT || 5000;

const seedDatabase = async () => {
  try {
    const [users] = await db.execute('SELECT COUNT(*) AS count FROM User');
    if (users[0].count === 0) {
      const hash = bcrypt.hashSync('admin123', 10);
      await db.execute(
        'INSERT INTO User (Username, Password, Role) VALUES (?, ?, ?), (?, ?, ?)',
        ['admin', hash, 'Admin', 'employee1', hash, 'Employee']
      );
      console.log('Default users seeded: admin / admin123, employee1 / admin123');
    }
  } catch (err) {
    if (err.code === 'ER_NO_SUCH_TABLE') {
      console.error('Tables not found. Run sql/vrs_database.sql first.');
    } else if (err.code === 'ECONNREFUSED' || err.code === 'ENOTFOUND') {
      console.error('MySQL not running. Start MySQL and run sql/vrs_database.sql.');
    } else {
      console.error('Seed check failed:', err.message);
    }
  }
};

db.getConnection()
  .then((conn) => {
    conn.release();
    console.log('Connected to MySQL database');
    return seedDatabase();
  })
  .then(() => {
    app.listen(PORT, () => {
      console.log(`VRS server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Database connection failed:', err.message);
    console.error('Make sure MySQL is running and the database exists.');
    app.listen(PORT, () => {
      console.log(`VRS server running on port ${PORT} (DB unavailable)`);
    });
  });
