import {
getAllProducts,
getProductByIdService,
createProductService,
updateProductService,
deleteProductService,
searchProductService
} from "../services/productService.js";

// Get all products
export const getAllProductsController = async (req, res) => {
  try {
    const products = await getAllProducts();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  } 
};

// Get product by id
export const getProductByIdController = async (req, res) => {
  try {
    const product = await getProductByIdService(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  } };
// Create product
export const createProductController = async (req, res) => {
  try {
    const product = await createProductService(req.body);
    res.status(201).json(product);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  } };
// Update product
export const updateProductController = async (req, res) => {
  try { 
    const product = await updateProductService(req.params.id, req.body);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  } };  
// Delete product
export const deleteProductController = async (req, res) => {
  try {   
    const product = await deleteProductService(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json({ message: "Product deleted" });
  } catch (err) {
    res.status(500).json({ message: "Server error" });
  } };
// Search product by title
export const searchProductsController = async (req, res) => {
  try {
    const query = req.query.q;
    if (!query) {
      return res.status(400).json({ message: "Query is required" });
    }           
    const results = await searchProductService(query);
    res.json(results);
  } catch (error) {
    res.status(500).json({ message: "Server error" });
  }
};