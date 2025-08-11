const mongoose = require("mongoose");
const colors = require("colors");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect("mongodb://localhost:27017/twitterclone", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`Connected to MongoDB Database: ${conn.connection.host}`.bgWhite.white);
  } catch (error) {
    console.log(`Error in MongoDB connection: ${error}`.bgRed.white);
  }
};

module.exports = connectDB;
