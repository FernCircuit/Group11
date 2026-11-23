//Initializes and connects to MongoDB Atlas
const mongoose = require("mongoose"); //import mongoose library
//create connection function
async function connectToMongoDB() { 
  //reads the login info from .env file
  const uri = process.env.MONGODB_URI; 
  //connect to db and confirm
  await mongoose.connect(uri);
  //log for debugging
  console.log("Connected to MongoDB Atlas!");
}
//export function to server.js
module.exports = { connectToMongoDB };