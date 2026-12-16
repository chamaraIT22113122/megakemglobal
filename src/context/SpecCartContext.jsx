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
    const existing = items.find((i) => i.id === product.id);
    if (existing) {
      if (product.quantityNote && product.quantityNote !== existing.quantityNote) {
        persist(
          items.map((i) =>
            i.id === product.id ? { ...i, quantityNote: product.quantityNote } : i
          )
        );
      }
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
        quantityNote: product.quantityNote || '',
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
