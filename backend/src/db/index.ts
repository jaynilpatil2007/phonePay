import mongoose from "mongoose";
const DB_NAME = "phonePay";

export const connectDB = async () => {
  try {
    const connectionInstance = await mongoose.connect(
      `${process.env.MONGO_URI}/${DB_NAME}`,
    );

    console.log(
      "MONGO DB connected || DB host: ",
      connectionInstance.connection.host,
    );
  } catch (error) {
    console.log("MONGO DB connection falied: ", error);
    process.exit(1);
  }
};
