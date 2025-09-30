// const jwt = require("jsonwebtoken");

// const auth = (roles = []) => {
//   return (req, res, next) => {
//     const token = req.headers["authorization"]?.split(" ")[1];
//     if (!token) return res.status(401).json({ message: "Unauthorized" });

//     try {
//       const decoded = jwt.verify(token, process.env.JWT_SECRET);
//       req.user = decoded;
//       if (roles.length && !roles.includes(decoded.role)) {
//         return res.status(403).json({ message: "Forbidden" });
//       }
//       next();
//     } catch {
//       res.status(401).json({ message: "Invalid token" });
//     }
//   };
// };

// module.exports = auth;

const jwt = require("jsonwebtoken");
const User = require("../models/User");
const Role = require("../models/Role");

const verifyToken = (req, res, next) => {
  const auth = req.headers.authorization;
  if (!auth || !auth.startsWith("Bearer "))
    return res.status(401).json({ message: "No token" });
  const token = auth.split(" ")[1];
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET);
    req.userId = payload.id;
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

// fetch user + role and attach to req.user
const loadUser = async (req, res, next) => {
  try {
    const user = await User.findById(req.userId).populate("role");
    if (!user) return res.status(404).json({ message: "User not found" });
    req.user = user;
    next();
  } catch (err) {
    next(err);
  }
};

const requireSuperadmin = (req, res, next) => {
  if (!req.user || !req.user.role)
    return res.status(403).json({ message: "Not allowed" });
  if (req.user.role.name !== "superadmin")
    return res.status(403).json({ message: "Superadmin only" });
  next();
};

// check module permission (moduleName is a string)
const checkModule = (moduleName) => {
  return (req, res, next) => {
    if (!req.user || !req.user.role)
      return res.status(403).json({ message: "Not authorized" });
    const allowed = req.user.role.modules || [];
    if (!allowed.includes(moduleName))
      return res.status(403).json({ message: "Module access denied" });
    next();
  };
};

module.exports = { verifyToken, loadUser, requireSuperadmin, checkModule };
