import React, { createContext, useContext, useState } from 'react';
import { CANTOS as CANTOS_INICIALES, CANTO_DETALLE as DETALLE_INICIAL } from '../data/mockData.js';

const CantosContext = createContext(null);

export function CantosProvider({ children }) {
  const [cantos, setCantos] = useState(CANTOS_INICIALES);
  const [detalles, setDetalles] = useState(DETALLE_INICIAL);

  const agregarCanto = (datos) => {
    const id = Date.now();
    const { letra, youtube, ...resto } = datos;
    setCantos((prev) => [...prev, { id, ...resto }]);
    setDetalles((prev) => ({ ...prev, [id]: { ...resto, letra: letra || '', youtube: youtube || '' } }));
    return id;
  };

  const editarCanto = (id, datos) => {
    const { letra, youtube, ...resto } = datos;
    setCantos((prev) => prev.map((c) => (c.id === id ? { ...c, ...resto } : c)));
    setDetalles((prev) => ({
      ...prev,
      [id]: { ...(prev[id] || {}), ...resto, letra: letra ?? prev[id]?.letra ?? '', youtube: youtube ?? prev[id]?.youtube ?? '' }
    }));
  };

  const eliminarCanto = (id) => {
    setCantos((prev) => prev.filter((c) => c.id !== id));
    setDetalles((prev) => {
      const copia = { ...prev };
      delete copia[id];
      return copia;
    });
  };

  return (
    <CantosContext.Provider value={{ cantos, detalles, agregarCanto, editarCanto, eliminarCanto }}>
      {children}
    </CantosContext.Provider>
  );
}

export function useCantos() {
  return useContext(CantosContext);
}
