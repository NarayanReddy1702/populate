import { Schema, mongoose } from "mongoose";

const productSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    image: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      required: true,
    },
    price: {
      type: String,
      required: true,
    },
    like: [{ type: Schema.Types.ObjectId, ref: "user" }],
  },
  { timestamps: true }
);

const Product = mongoose.model("product", productSchema);
export default Product;
