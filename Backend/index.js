import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { connectDB } from './Config/DataBase.js'
import foodRouter from './Routes/foodRoute.js'
import userRouter from './Routes/userRoute.js'
import cartRouter from './Routes/cartRoute.js'
import orderRouter from './Routes/orderRoute.js'

dotenv.config()
const PORT = process.env.PORT
//app config
const app = express()
const port = PORT

//middleware
app.use(express.json())
app.use(cors())

//db connection
connectDB()

//api endpoints
app.use("/api/food",foodRouter)
app.use("/images",express.static('Uploads'))
app.use("/api/user",userRouter)
app.use("/api/cart",cartRouter)
app.use("/api/order",orderRouter)

// app.get("/",(req,res)=>{
//     res.send("Hi")

// })

app.listen(port,()=>{
    console.log(`Server Started on http://localhost:${port}`)
})