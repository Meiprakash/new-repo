import mongoose from "mongoose";
import "dotenv/config";

const database = async () => {
  try {
    await mongoose.connect(process.env.URL);
    console.log(`database connected successfully`);
  } catch (e) {
    console.log(`its not conected`, e.message);
  }
};

export default database;
