module.exports = {
  getAllCustomers: `SELECT * FROM Customer`,

  getCustomerById: `SELECT * FROM Customer WHERE CustomerID = ?`,

  createCustomer: `INSERT INTO Customer (FullName, NationalID, Phone, Email) VALUES (?, ?, ?, ?)`,

  updateCustomer: `UPDATE Customer SET FullName = ?, NationalID = ?, Phone = ?, Email = ? WHERE CustomerID = ?`,

  deleteCustomer: `DELETE FROM Customer WHERE CustomerID = ?`,

  searchCustomer: `SELECT * FROM Customer WHERE FullName LIKE ? OR NationalID LIKE ? OR Phone LIKE ? OR Email LIKE ?`
};
