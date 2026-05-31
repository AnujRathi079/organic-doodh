import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import cartRoutes from "./routes/cartRoutes.js";
import paymentRoutes from "./routes/paymentRoutes.js";

import connectDB from "./config/db.js";
import authRoutes from "./routes/authRoutes.js";

dotenv.config({
  path: "./server/.env"
});

console.log("MONGO_URI =", process.env.MONGO_URI);
console.log("PORT =", process.env.PORT);
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Organic Doodh API Running...");
});

app.use("/api/auth", authRoutes);
app.use(
  "/api/cart",
  cartRoutes
);
app.use(
  "/api/payment",
  paymentRoutes
);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server Running On Port ${PORT}`);
});
