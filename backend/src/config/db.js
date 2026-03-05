import mongoose from "mongoose";
import dns from "node:dns";

const ATLAS_DNS_FALLBACK = ["1.1.1.1", "8.8.8.8"];

const connectWithUri = (mongoUri) =>
  mongoose.connect(mongoUri, {
    serverSelectionTimeoutMS: 10000,
    connectTimeoutMS: 10000
  });

const connectDB = async () => {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    throw new Error("MONGODB_URI is required. Configure your MongoDB Atlas connection string in backend/.env.");
  }

  try {
    await connectWithUri(mongoUri);
  } catch (error) {
    const isSrvDnsError = error?.code === "ECONNREFUSED" || error?.code === "ENOTFOUND";
    if (isSrvDnsError && mongoUri.startsWith("mongodb+srv://")) {
      try {
        dns.setServers(ATLAS_DNS_FALLBACK);
        await connectWithUri(mongoUri);
      } catch (retryError) {
        const retryIsDnsError = retryError?.code === "ECONNREFUSED" || retryError?.code === "ENOTFOUND";
        if (retryIsDnsError) {
          throw new Error(
            "Unable to resolve MongoDB Atlas host. Check network/DNS access and verify MONGODB_URI uses a valid Atlas SRV URL."
          );
        }
        if (retryError?.name === "MongooseServerSelectionError" || retryError?.name === "MongoServerError") {
          throw new Error(`MongoDB connection failed: ${retryError.message}`);
        }
        throw retryError;
      }
    } else if (isSrvDnsError) {
      throw new Error(
        "Unable to resolve MongoDB host. Check network/DNS access and verify MONGODB_URI is valid."
      );
    }

    if (error?.name === "MongooseServerSelectionError") {
      throw new Error(`MongoDB connection failed: ${error.message}`);
    }

    if (mongoose.connection.readyState !== 1) {
      throw error;
    }
  }

  console.log(`MongoDB connected: ${mongoose.connection.host}`);
};

export default connectDB;
