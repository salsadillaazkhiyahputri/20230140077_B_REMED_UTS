exports.isAdmin = (req, res, next) => {
  const role = req.headers["x-user-role"];
  if (role === "admin") next();
  else res.status(403).json({ message: "Access denied (Admin only)" });
};

exports.isUser = (req, res, next) => {
  const role = req.headers["x-user-role"];
  if (role === "user") next();
  else res.status(403).json({ message: "Access denied (User only)" });
};
