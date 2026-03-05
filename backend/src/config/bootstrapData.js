import bcrypt from "bcryptjs";
import Product from "../models/Product.js";
import User from "../models/User.js";
import { buildSampleProducts } from "../seed/sampleProducts.js";

export const bootstrapData = async () => {
  const adminEmail = process.env.ADMIN_EMAIL || "admin@example.com";
  const adminPassword = process.env.ADMIN_PASSWORD || "Admin@123";
  const adminName = process.env.ADMIN_NAME || "Admin";

  const existingAdmin = await User.findOne({ email: adminEmail });
  if (!existingAdmin) {
    const passwordHash = await bcrypt.hash(adminPassword, 10);
    await User.create({
      name: adminName,
      email: adminEmail,
      password: passwordHash,
      role: "admin"
    });
    console.log(`Bootstrap: created default admin ${adminEmail}`);
  } else if (existingAdmin.role !== "admin") {
    existingAdmin.role = "admin";
    await existingAdmin.save();
    console.log(`Bootstrap: elevated ${adminEmail} to admin`);
  }

  const productCount = await Product.countDocuments({});
  if (productCount === 0) {
    await Product.insertMany(buildSampleProducts());
    console.log("Bootstrap: inserted sample products");
  }
};
