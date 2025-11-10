const express=require('express')
const app=express()
const cors=require('cors')
app.use(cors())
const {dbconnection}=require('./config/db')
require('dotenv').config()
dbconnection()

const routing=require('./Routes/route')
app.use(express.json())
app.use('/api',routing)
app.get('/',(req,res)=>{
    res.send('CONTACT APP')
})

app.listen(process.env.PORT,err=>{
    if(err) throw err
    console.log(`Server running at port ${process.env.PORT}`)
})





//!package.json
//!basic server
//!db Connections
//!secure port no and db connection string
//!create schema
//!controller
//!routes
