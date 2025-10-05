const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")
const userRoutes = require("./routes/userRoutes")

const app = express()
app.use(cors()) 
app.use(express.json())
app.use(express.urlencoded({extended:true}))

mongoose.connect("mongodb://127.0.0.1:27017/lostandfound",{
    useNewUrlParser: true,
    useUnifiedTopology: true
})
.then(() => console.log("Connected to MongoDB"))
.catch(err => console.log(err))

app.use("/api", userRoutes)

app.listen(8000,() =>{
    console.log("Server is running at http://localhost:8000")
})
 
 
// const friends = ["Mark","Karlo","Cristine"]
 
// app.get("/api/tryserver",(req,res)=>{
//     res.json({
//         message: "wew",
//         friends
//     })
// })
 
 
// app.get("/api/showperson",(req,res)=>{
//     res.json({
//         personFirstName: faker.person.firstName(),
//         personLastName: faker.person.lastName(),
//         personPhoneNumber: faker.phone.imei()
//     })
// })