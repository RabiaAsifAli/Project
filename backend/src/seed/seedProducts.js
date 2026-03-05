import dotenv from "dotenv";
import mongoose from "mongoose";
import connectDB from "../config/db.js";
import Product from "../models/Product.js";
import { buildSampleProducts } from "./sampleProducts.js";

dotenv.config();

const seedProducts = async () => {
  try {
    await connectDB();

    const sampleProducts = buildSampleProducts();
    await Product.deleteMany({});
    await Product.insertMany(sampleProducts);
    console.log(`Inserted ${sampleProducts.length} clothing products`);
  } catch (error) {
    console.error(`Seed products failed: ${error.message}`);
    process.exitCode = 1;
  } finally {
    await mongoose.connection.close();
  }
};

seedProducts();
