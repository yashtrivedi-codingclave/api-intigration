import mongoose from "mongoose";

const connectDB = async () => {
  if (!process.env.MONGODB_URI) {
    console.log("MONGO URI Missing");
  }
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    console.log("Mongo DB Connected");
  } catch (error) {
    console.error(error.message);
  }
};
export default connectDB;
