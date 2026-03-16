import express from 'express'
import {connectdb} from './config/db.js'
const app = express() ; 
import foodRouter from './routes/foodRoute.js';
import userRouter from './routes/userRoute.js'
import cors from "cors"
import dotenv from "dotenv";
dotenv.config();

app.use(express.json())
app.use(cors());
app.get('/',(req,res)=>{
    res.send("hello")
})

connectdb();

app.use("/api/food",foodRouter)
app.use("/images",express.static('uploads'))
app.use('/api/user',userRouter)
app.listen(3000)
console.log("http://localhost:3000/")