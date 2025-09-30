const mongoose = require("mongoose");

const RoleSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true }, // e.g. "superadmin", "manager"
  modules: [{ type: String }], // e.g. ["dashboard","users","roles","reports"]
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model("Role", RoleSchema);
