import mongoose from "mongoose";

export async function connectDB() {
  const mongo_uri = process.env.MONGO_URI;
  if (!mongo_uri) {
    throw new Error("MONGO_URI is not configured");
  }

  if (mongoose.connection.readyState >= 1) {
    return;
  }

  try {
    await mongoose.connect(mongo_uri);
    console.log("DB Connection Successful");
  } catch (e) {
    console.error("Error Connecting to DB", e);
    throw e;
  }
}
