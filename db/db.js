import mongoose from "mongoose";
async function DBConnection() {
  try {
  const db =   await mongoose.connect(`mongodb://${process.env.MONGODB_URL}/${process.env.DB_NAME}`);
    console.log("Mongodb Connected Successfully !");
  } catch (error) {
    console.log("MongoDB Connection Error");
  }
}

export default DBConnection;
