import { Router } from "express";
import Joi from "joi";
import { validateBody } from "../middleware/validation.js";

import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productsController.js";
const router = Router();


// Esquemas Joi (Semana 2 pide validación)
const createProductSchema = Joi.object({
  name: Joi.string().min(2).max(80).required(),
  category: Joi.string().valid("food", "grocery", "pharmacy").required(),
  price: Joi.number().positive().precision(2).required(),
  stock: Joi.number().integer().min(0).required(),
});

const updateProductSchema = Joi.object({
  name: Joi.string().min(2).max(80),
  category: Joi.string().valid("food", "grocery", "pharmacy"),
  price: Joi.number().positive().precision(2),
  stock: Joi.number().integer().min(0),
}).min(1);

// CRUD
router.get("/", getProducts);
router.get("/:id", getProductById);
router.post("/", validateBody(createProductSchema), createProduct);
router.put("/:id", validateBody(updateProductSchema), updateProduct);
router.delete("/:id", deleteProduct);

export default router;
