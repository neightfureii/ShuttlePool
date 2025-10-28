import mongoose from "mongoose";

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  category: String,
  size: [String],
  image: String,
  description: String,
});

const Product = mongoose.model("Product", productSchema);
export default Product;
