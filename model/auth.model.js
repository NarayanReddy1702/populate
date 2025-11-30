import {mongoose,Schema} from "mongoose";

const userSchema = new Schema({
    username:{
        type:String,
        required:true
    },
    email:{
        type:String,
        required:true,
        unique:true,
        lowercase:true
    },
    password:{
        type:String,
        required:true
    },
    picture:{
        type:String
    },
    gender:{
        type:String,
        enum:["male","female"],
        required:true
    },
    productId: [
      {
        type:Schema.Types.ObjectId,
        ref: "product",
      },
    ]
},{timestamps:true})

const User = mongoose.model("user",userSchema)
export default User