import { createContext, useState, useEffect } from 'react';
import { fetchProducts, fetchCategories, fetchSuppliers } from '../services/api';

export const GlobalContext = createContext(null);

export function GlobalProvider({ children }) {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [suppliers, setSuppliers] = useState([]);
  const [user, setUser] = useState(null);

  useEffect(() => {
    // load mock data on mount
    fetchProducts().then(setProducts);
    fetchCategories().then(setCategories);
    fetchSuppliers().then(setSuppliers);
  }, []);

  const value = {
    products,
    setProducts,
    categories,
    setCategories,
    suppliers,
    setSuppliers,
    user,
    setUser,
  };

  return (
    <GlobalContext.Provider value={value}>{children}</GlobalContext.Provider>
  );
}
