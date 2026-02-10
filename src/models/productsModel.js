import { v4 as uuidv4 } from "uuid";

// Array en memoria (simula base de datos)
const products = [
  {
    id: uuidv4(),
    name: "Hamburguesa clásica",
    category: "food",
    price: 6.5,
    stock: 20,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: uuidv4(),
    name: "Arroz 1kg",
    category: "grocery",
    price: 2.2,
    stock: 50,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Obtener todos los productos
export function getAll() {
  return products;
}

// Obtener producto por ID
export function getById(id) {
  return products.find(p => p.id === id) || null;
}

// Crear producto
export function create(data) {
  const now = new Date().toISOString();

  const newProduct = {
    id: uuidv4(),
    ...data,
    createdAt: now,
    updatedAt: now,
  };

  products.push(newProduct);
  return newProduct;
}

// Actualizar producto
export function update(id, data) {
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return null;

  products[index] = {
    ...products[index],
    ...data,
    updatedAt: new Date().toISOString(),
  };

  return products[index];
}

// Eliminar producto
export function remove(id) {
  const index = products.findIndex(p => p.id === id);
  if (index === -1) return false;

  products.splice(index, 1);
  return true;
}
