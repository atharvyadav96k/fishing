const mongoose = require("mongoose");

let connectionPromise = null;

function connectDB() {
  if (connectionPromise) return connectionPromise;

  const uri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/fake_attack_website";
  connectionPromise = mongoose.connect(uri).then((conn) => {
    console.log("MongoDB connected:", uri);
    return conn;
  });

  return connectionPromise;
}

module.exports = connectDB;
