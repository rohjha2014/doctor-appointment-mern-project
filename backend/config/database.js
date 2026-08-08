const mongoose = require("mongoose");
require("dotenv").config();

const connectDB = ()=>{ 
    mongoose.connect(process.env.MONGO_URL) 

    .then(() => {
        console.log("Database connected successfully");
    })
    .catch((err) => {
        console.error("Error connecting to MongoDB:", err);
    }); 
}




module.exports = connectDB;