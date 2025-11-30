import fileUpload from "../service/upload.service.js"
import {v4 as uuid } from "uuid"
import Product from "../model/product.model.js"
import User from "../model/auth.model.js"

async function createProduct(req,res){
    try {
        const {title, image,description,price}=req.body
        if (!req.file) {
            return res.status(401).json({message:"Failed to get file details", success:false})
        }

        const {buffer}=req.file
        const imgUrl = await fileUpload(buffer,uuid())
        const product = await Product.create({
           title,
           image:imgUrl?.url,
           description,
           price
        })
        if(!product){
            return res.status(404).json({message:'Error While creating User',success:false})
        }
    
        res.status(201).json({message:"Product Created Successfully !",success:true,product})
    } catch (error) {
        res.status(404).json({message:"Failed to create product",success:false})
    }
}

async function addProduct(req,res) {
   try {
     const {productId} = req.body
     if(!productId){
         return res.status(404).json({message:"Failed to get ProductId",success:false})
     }
 
     const user = req.user
 
     const existProduct = await Product.findById(productId)
 
     if(!existProduct){
         return res.status(404).json({message:"Failed to get Exist Product ",success:false})
     }
    const populateUser =  await User.findByIdAndUpdate(user?._id,{$addToSet:{productId:productId}},{new:true}).populate({
        path:"productId",
        select:["title"]
    })
    if(!populateUser){
     return res.status(404).json({message:"Failed to populate product into user",success:false})
    }
    res.status(201).json({message:"Product Added Successfully !",success:true,user:populateUser})
 
   } catch (error) {
    res.status(404).json({message:"Error While Adding Product"})
   }
}

async function getAllProducts (req, res) {
  try {
    const allProducts = await Product.find({})
    if (!allProducts) {
      return res
        .status(404)
        .json({ message: "Failed to get all product", success: false });
    }
    res.status(201).json({
      message: "Get All Products Successfully",
      success: true,
      products: allProducts,
    });

  } catch (error) {
       res
      .status(404)
      .json({ message: "Error While getting All product", success: false });
  }
};

async function doLike(req,res) {
   try {
     const {productId}=req.body
     if(!productId){
         return res.status(501).json({message:"Failed to get product Id ",success:false})
     }
      const user = req.user
      const existUser = await User.findById(user._id)
      if(!existUser){
         return res.status(404).json({message:"Failed to get user",success:false})
      }
 
      const product = await Product.findByIdAndUpdate(productId,{$addToSet:{like:user._id}},{new:true}).populate("like")
      
      if(!product){
         return res.status(404).json({message:"Failed to update like",success:false})
      }
 
      res.status(201).json({message:"Product Updated Successfully!",success:true,product})
   } catch (error) {
    res.status(404).json({message:"Error While Updateing the Product Like"})
   }
      
}


export {
    createProduct,
    addProduct,
    getAllProducts,
    doLike
}