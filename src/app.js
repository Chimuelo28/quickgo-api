import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import productsRoutes from "./routes/productsRoutes.js";
import { notFoundHandler, errorHandler } from "./middleware/errorHandler.js";
import crypto from "crypto";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// requestId (solo uno)
app.use((req, res, next) => {
  res.locals.requestId = crypto.randomUUID();
  next();
});

app.use("/api/products", productsRoutes);

app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "QuickGo API running",
  });
});

const PORT = process.env.PORT || 3000;

app.use(notFoundHandler);
app.use(errorHandler);

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});
