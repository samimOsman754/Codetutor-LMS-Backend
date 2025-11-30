import mongoose from "mongoose";

declare global {
  var _mongoose: Promise<typeof mongoose> | undefined;
}

const connectwithOptions = async () => {
  const uri = process.env.MONGODB_URL!;

  const isProduction = process.env.NODE_ENV === "production";
  mongoose.set("bufferTimeoutMS", isProduction ? 30000 : 60000);
  return mongoose.connect(uri, {
    serverSelectionTimeoutMS: 30000,
    connectTimeoutMS: 20000,
    socketTimeoutMS: 60000,
    maxPoolSize: isProduction ? 20 : 10,
    minPoolSize: isProduction ? 5 : 2,
    bufferCommands: false,
    retryReads: true,
  });
};

const connectDB = async () => {
  try {
    if (!process.env.MONGODB_URL) {
      throw new Error("MONGODB_URL is not defined in environment variables");
    }

    if (!global._mongoose) {
      global._mongoose = connectwithOptions();
    }

    await global._mongoose;
    console.log("Database connected successfully");

    mongoose.connection.on("error", (err) => {
      console.error("Database connection error:", err);
    });

    mongoose.connection.on("disconnected", () => {
      console.log("Database disconnected");
    });
  } catch (error) {
    console.error("Database connection failed:", error);
    throw error;
  }
};

export default connectDB;
