const mongoose=require('mongoose')

exports.dbconnection=async()=>{
    await mongoose.connect(process.env.MONGODB_URL)
    console.log("Database Connected")
}
// dbconnection()

