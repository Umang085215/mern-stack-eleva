const express = require("express");
const bcrypt = require("bcryptjs");
const User = require("../models/User");
const Role = require("../models/Role");
const {
  verifyToken,
  loadUser,
  requireSuperadmin,
  checkModule,
} = require("../middleware/auth");

const router = express.Router();

// Create user (superadmin only)
router.post("/", verifyToken, loadUser, requireSuperadmin, async (req, res) => {
  const { name, email, password, roleId } = req.body;
  try {
    const existing = await User.findOne({ email });
    if (existing)
      return res.status(400).json({ message: "Email already exists" });

    const role = await Role.findById(roleId);
    if (!role) return res.status(400).json({ message: "Role not found" });

    const hashed = await bcrypt.hash(password, 10);
    const user = new User({ name, email, password: hashed, role: role._id });
    await user.save();
    res.status(201).json({ message: "User created", userId: user._id });
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// get all users (superadmin only)
router.get("/", verifyToken, loadUser, requireSuperadmin, async (req, res) => {
  const users = await User.find({}).populate("role", "name modules");
  res.json(users);
});

// protected example: only users with "users" module can access
router.get(
  "/module-test",
  verifyToken,
  loadUser,
  checkModule("users"),
  async (req, res) => {
    res.json({ message: "You have access to users module" });
  }
);

module.exports = router;
