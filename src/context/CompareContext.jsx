import { createContext, useContext, useState } from 'react';

const MAX_COMPARE = 3;

const CompareContext = createContext({
  compareItems: [],
  compareOpen: false,
  setCompareOpen: () => {},
  toggleCompare: () => {},
  removeCompare: () => {},
  clearCompare: () => {},
  isInCompare: () => false,
});

export function CompareProvider({ children }) {
  const [compareItems, setCompareItems] = useState([]);
  const [compareOpen, setCompareOpen] = useState(false);

  const toggleCompare = (product) => {
    setCompareItems((prev) => {
      const exists = prev.some((p) => p.id === product.id);
      if (exists) {
        return prev.filter((p) => p.id !== product.id);
      }
      if (prev.length >= MAX_COMPARE) {
        return [...prev.slice(1), product];
      }
      return [...prev, product];
    });
  };

  const removeCompare = (id) => {
    setCompareItems((prev) => prev.filter((p) => p.id !== id));
  };

  const clearCompare = () => {
    setCompareItems([]);
    setCompareOpen(false);
  };

  const isInCompare = (id) => compareItems.some((p) => p.id === id);

  return (
    <CompareContext.Provider
      value={{
        compareItems,
        compareOpen,
        setCompareOpen,
        toggleCompare,
        removeCompare,
        clearCompare,
        isInCompare,
      }}
    >
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  return useContext(CompareContext);
}
