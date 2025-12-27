import express from "express"
import mongoose from "mongoose";
import dotenv from "dotenv";
import chatbotRoutes from "./routes/chatbot.route.js";

const app=express()
//middleware
app.use(express.json());

dotenv.config()

const port=process.env.PORT ||3000
// database connection 
mongoose.connect(process.env.MongoDB_URI)
.then(()=>{
     console.log("connected to mongodb")
}).catch((error)=>{
    console.log("error occured", error);
})




//defining routes
 app.use("/bot/v1/", chatbotRoutes)

app.listen(port, ()=>{
    console.log(`app listeniing on port ${port}`)
})

