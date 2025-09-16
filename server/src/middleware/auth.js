const jwt = require('jsonwebtoken');

function auth(requiredRole) {
  return (req, res, next) => {
    const header = req.headers.authorization;
    if (!header) return res.sendStatus(401);
    const token = header.split(" ")[1];
    try {
      const decoded = jwt.verify(token, "secret");
      if (requiredRole && decoded.role !== requiredRole)
        return res.sendStatus(403);
      req.user = decoded;
      next();
    } catch {
      res.sendStatus(401);
    }
  };
}
module.exports = auth;
