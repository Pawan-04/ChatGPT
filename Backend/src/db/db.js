const mongoose = require("mongoose");

const connectDB = async()=>{
    try{
        await mongoose.connect(process.env.MONGODB_URI)
        console.log("DB connected")
    }

    catch(err){
        console.log("can't connect to db",err)
    }
}

module.exports = connectDB;