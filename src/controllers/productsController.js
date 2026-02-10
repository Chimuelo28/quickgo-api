import * as Products from "../models/productsModel.js";
import { AppError } from "../utils/AppError.js";

// Obtener todos los productos
export function getProducts(req, res) {
  const products = Products.getAll();

  res.status(200).json({
    data: products,
    errors: null,
  });
}

// Obtener producto por ID
export function getProductById(req, res, next) {
  const { id } = req.params;
  const product = Products.getById(id);

  if (!product) {
    return next(
      new AppError("Producto no encontrado", 404, "PRODUCT_NOT_FOUND")
    );
  }

  res.status(200).json({
    data: product,
    errors: null,
  });
}

// Crear producto
export function createProduct(req, res) {
  const product = Products.create(req.body);

  res.status(201).json({
    data: product,
    errors: null,
  });
}

// Actualizar producto
export function updateProduct(req, res, next) {
  const { id } = req.params;
  const updated = Products.update(id, req.body);

  if (!updated) {
    return next(
      new AppError("Producto no encontrado", 404, "PRODUCT_NOT_FOUND")
    );
  }

  res.status(200).json({
    data: updated,
    errors: null,
  });
}

// Eliminar producto
export function deleteProduct(req, res, next) {
  const { id } = req.params;
  const removed = Products.remove(id);

  if (!removed) {
    return next(
      new AppError("Producto no encontrado", 404, "PRODUCT_NOT_FOUND")
    );
  }

  res.status(204).send();
}
