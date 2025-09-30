require("dotenv").config();
const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const Role = require("./models/Role");
const User = require("./models/User");

async function superAdmin() {
  await mongoose.connect(process.env.MONGO_URI);
  // create superadmin role
  let superRole = await Role.findOne({ name: "superadmin" });
  if (!superRole) {
    superRole = new Role({
      name: "superadmin",
      modules: ["dashboard", "users", "roles", "settings", "reports", "orders"],
    });
    await superRole.save();
    console.log("Created superadmin role");
  } else console.log("superadmin role exists");

  // create superadmin user
  let admin = await User.findOne({ email: "superadmin@gmail.com" });
  if (!admin) {
    const hashed = await bcrypt.hash("SuperAdmin123", 10);
    admin = new User({
      name: "Super Admin",
      email: "superadmin@gmail.com",
      password: hashed,
      role: superRole._id,
      message: "SuperAdmin created successfully",
    });
    await admin.save();
    console.log(
      "Created superadmin user: superadmin@gmail.com / SuperAdmin123"
    );
  } else console.log("superadmin user exists");

  process.exit(0);
}

superAdmin().catch((err) => {
  console.error(err);
  process.exit(1);
});
