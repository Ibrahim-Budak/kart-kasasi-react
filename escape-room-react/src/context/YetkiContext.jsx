import React, { createContext, useContext, useState } from 'react';

const YetkiContext = createContext(null);

export function YetkiProvider({ children }) {
  const [yetki, setYetki] = useState('Misafir');

  const yetkiDegistir = () => {
    setYetki((onceki) => (onceki === 'Misafir' ? 'Admin' : 'Misafir'));
  };

  const yetkiAyarla = (yeniYetki) => {
    setYetki(yeniYetki);
  };

  return (
    <YetkiContext.Provider value={{ yetki, yetkiDegistir, yetkiAyarla }}>
      {children}
    </YetkiContext.Provider>
  );
}

export function useYetki() {
  const context = useContext(YetkiContext);
  if (!context) {
    throw new Error('useYetki, YetkiProvider içinde kullanılmalıdır.');
  }
  return context;
}