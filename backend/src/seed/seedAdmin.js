import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import mongoose from "mongoose";
import User from "../models/User.js";
import connectDB from "../config/db.js";

dotenv.config();

const seedAdmin = async () => {
  try {
    await connectDB();

    const email = process.env.ADMIN_EMAIL || "admin@example.com";
    const adminName = process.env.ADMIN_NAME || "Admin";
    const password = process.env.ADMIN_PASSWORD || "Admin@123";
    const passwordHash = await bcrypt.hash(password, 10);

    await User.findOneAndUpdate(
      { email },
      {
        $set: {
          name: adminName,
          email,
          password: passwordHash,
          role: "admin"
        }
      },
      { upsert: true, new: true }
    );

    console.log(`Admin ready: ${email} / ${password}`);
  } catch (error) {
    console.error(`Seed admin failed: ${error.message}`);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seedAdmin();
