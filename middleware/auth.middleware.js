import jwt from "jsonwebtoken"
import User from "../model/auth.model.js"


async function authMiddleware(req,res,next){

    const token = req.cookies.token
    if (!token) {
        return res.status(404).json({message:"Failed to get token",success:false})
    }
   const userInfo = jwt.verify(token,process.env.JWT)
   const user = await User.findById(userInfo._id)
   if(!user){
    return res.status(400).json({message:"User is not found",success:false})
   }
   req.user = user
   next()
}

export {
    authMiddleware
}