import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js ";
import productRoutes from "./routes/productRoutes.js";
import cors from "cors";
dotenv.config();

const app = express();

app.use(cors());
app.get("/", (req, res) => {
  res.send("Movie API is running...");
});
app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);

export default app;