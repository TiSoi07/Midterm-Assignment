import Product from "../models/Product.js";

// Get all products
export const getAllProducts = async () => {
  return await Product.find();
};

// Get product by id
export const getProductByIdService = async (id) => {
  return await Product.findById(id);
};

// Create product
export const createProductService = async (data, userId) => {
  return await Product.create({
    ...data,
    createdBy: userId
  });
};

// Update product
export const updateProductService = async (id, data) => {
  return await Product.findByIdAndUpdate(
    id,
    data,
    { new: true, runValidators: true }
  );
};

// Delete product
export const deleteProductService = async (id) => {
  return await Product.findByIdAndDelete(id);
};

// Search product by title
export const searchProductService = async (query) => {
  return await Product.find({
    title: { $regex: query, $options: "i" }
  }).limit(20);
};

// Optional: if you have an API call for frontend
export const searchProducts = (query) =>
  api.get(`/products/search?q=${query}`);
