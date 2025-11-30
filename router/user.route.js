import { Router } from "express";
import { getAllUser, login, logout, register } from "../controller/auth.controller.js";
import { authMiddleware } from "../middleware/auth.middleware.js";



const userRouter = Router()
userRouter.post("/register",register)
userRouter.post("/login",login)
userRouter.get("/getAllUsers",authMiddleware,getAllUser)
userRouter.post("/logout",logout)


export default userRouter