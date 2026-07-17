import React, { createContext, useContext, useState } from 'react';
import { LISTAS as LISTAS_INICIALES } from '../data/mockData.js';

const ListasContext = createContext(null);

export function ListasProvider({ children }) {
  const [listas, setListas] = useState(LISTAS_INICIALES);

  const agregarLista = (datos) => {
    setListas((prev) => [...prev, { id: Date.now(), ...datos, total: datos.cantos.length }]);
  };

  const editarLista = (id, datos) => {
    setListas((prev) => prev.map((l) => (l.id === id ? { ...l, ...datos, total: datos.cantos.length } : l)));
  };

  const eliminarLista = (id) => {
    setListas((prev) => prev.filter((l) => l.id !== id));
  };

  return (
    <ListasContext.Provider value={{ listas, agregarLista, editarLista, eliminarLista }}>
      {children}
    </ListasContext.Provider>
  );
}

export function useListas() {
  return useContext(ListasContext);
}
