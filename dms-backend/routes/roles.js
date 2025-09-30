const express = require("express");
const router = express.Router();
const Role = require("../models/Role");
const {
  verifyToken,
  loadUser,
  requireSuperadmin,
} = require("../middleware/auth");

// Create role (superadmin only)
router.post("/", verifyToken, loadUser, requireSuperadmin, async (req, res) => {
  const { name, modules } = req.body;
  try {
    const role = new Role({ name, modules });
    await role.save();
    res.status(201).json(role);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// List roles
router.get("/", verifyToken, loadUser, requireSuperadmin, async (req, res) => {
  const roles = await Role.find({});
  res.json(roles);
});

// update role
router.put(
  "/:id",
  verifyToken,
  loadUser,
  requireSuperadmin,
  async (req, res) => {
    const { id } = req.params;
    const { name, modules } = req.body;
    try {
      const role = await Role.findByIdAndUpdate(
        id,
        { name, modules },
        { new: true }
      );
      res.json(role);
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }
);

// delete role
router.delete(
  "/:id",
  verifyToken,
  loadUser,
  requireSuperadmin,
  async (req, res) => {
    try {
      await Role.findByIdAndDelete(req.params.id);
      res.json({ message: "Deleted" });
    } catch (err) {
      res.status(400).json({ message: err.message });
    }
  }
);

module.exports = router;
