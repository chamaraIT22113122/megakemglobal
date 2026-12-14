import { createContext, useContext, useState } from 'react';

const STORAGE_KEY = 'megakem_spec_cart_v1';

const SpecCartContext = createContext({
  items: [],
  drawerOpen: false,
  setDrawerOpen: () => {},
  addItem: () => {},
  removeItem: () => {},
  clearItems: () => {},
  isInSpec: () => false,
});

export function SpecCartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [drawerOpen, setDrawerOpen] = useState(false);

  const persist = (next) => {
    setItems(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // ignore
    }
  };

  const addItem = (product) => {
    if (items.some((i) => i.id === product.id)) {
      setDrawerOpen(true);
      return;
    }
    persist([
      ...items,
      {
        id: product.id,
        name: product.name,
        category: product.category,
        packSize: product.packSize || 'Standard Pack',
        image: product.image,
      },
    ]);
  };

  const removeItem = (id) => {
    persist(items.filter((i) => i.id !== id));
  };

  const clearItems = () => {
    persist([]);
  };

  const isInSpec = (id) => items.some((i) => i.id === id);

  return (
    <SpecCartContext.Provider
      value={{ items, drawerOpen, setDrawerOpen, addItem, removeItem, clearItems, isInSpec }}
    >
      {children}
    </SpecCartContext.Provider>
  );
}

export function useSpecCart() {
  return useContext(SpecCartContext);
}
