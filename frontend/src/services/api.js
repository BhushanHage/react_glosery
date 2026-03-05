import { products, categories, suppliers } from './mockData';

// simple promises to mimic async calls
export function fetchProducts() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(products), 200);
  });
}

export function fetchCategories() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(categories), 200);
  });
}

export function fetchSuppliers() {
  return new Promise((resolve) => {
    setTimeout(() => resolve(suppliers), 200);
  });
}
