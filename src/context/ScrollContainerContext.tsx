import React, { createContext, useContext, useState, ReactNode } from 'react';

type ScrollContainerContextType = {
  container: HTMLDivElement | null;
  setScrollContainer: (el: HTMLDivElement | null) => void;
};

const ScrollContainerContext = createContext<ScrollContainerContextType>({
  container: null,
  setScrollContainer: () => {},
});

export function ScrollContainerProvider({ children }: { children: ReactNode }) {
  const [container, setScrollContainer] = useState<HTMLDivElement | null>(null);
  return (
    <ScrollContainerContext.Provider value={{ container, setScrollContainer }}>
      {children}
    </ScrollContainerContext.Provider>
  );
}

export function useScrollContainer(): ScrollContainerContextType {
  return useContext(ScrollContainerContext);
}
