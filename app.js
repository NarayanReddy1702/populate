import express from "express"

import dotenv from "dotenv"
import cors from "cors"
import userRouter from "./router/user.route.js"
import productRoute from "./router/product.route.js"
import cookieParser from "cookie-parser"

dotenv.config({})
const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser())
app.use(cors({
    origin:"http://localhost:5173",
    credentials:true
}))

app.use("/api/user",userRouter)
app.use("/api/product",productRoute)

export default app