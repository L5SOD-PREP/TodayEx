const requireAuth = (req, res, next) => {
  if (req.session && req.session.user) {
    return next();
  }
  return res.status(401).json({ error: 'Unauthorized. Please login first.' });
};

const requireAdmin = (req, res, next) => {
  if (req.session && req.session.user && req.session.user.Role === 'Admin') {
    return next();
  }
  return res.status(403).json({ error: 'Forbidden. Admin access required.' });
};

module.exports = { requireAuth, requireAdmin };
