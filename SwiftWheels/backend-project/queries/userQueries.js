module.exports = {
  getAllUsers: `SELECT UserID, Username, Role FROM User`,

  getUserByUsername: `SELECT * FROM User WHERE Username = ?`,

  createUser: `INSERT INTO User (Username, Password, Role) VALUES (?, ?, ?)`
};
