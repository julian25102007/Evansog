import React, { useState } from 'react';
import { CORISTAS } from '../../data/mockData.js';
import Toast from '../../components/Toast.jsx';
import { IconSearch } from '../../components/Icons.jsx';

export default function Coristas() {
  const [busqueda, setBusqueda] = useState('');
  const [toast, setToast] = useState('');

  const coristas = CORISTAS.filter((c) => c.nombre.toLowerCase().includes(busqueda.toLowerCase()));

  return (
    <div>
      <div className="page-toolbar">
        <div className="search-input">
          <IconSearch />
          <input placeholder="Buscar Coristas" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
        </div>
      </div>

      <div className="table-wrap">
        <table className="evan-table">
          <thead><tr><th>Nombre</th><th>Teléfono</th><th>Fecha Ingreso</th><th>Acciones</th></tr></thead>
          <tbody>
            {coristas.map((c) => (
              <tr key={c.id}>
                <td style={{ fontWeight: 700 }}>{c.nombre}</td>
                <td>{c.telefono}</td>
                <td>{c.fechaIngreso}</td>
                <td>
                  <button className="btn btn-ghost btn-sm" style={{ marginRight: 6 }} onClick={() => setToast('¡Asistencia! El corista asistió.')}>Asistió</button>
                  <button className="btn btn-ghost btn-sm" onClick={() => setToast('No asistió')}>No asistió</button>
                </td>
              </tr>
            ))}
            {coristas.length === 0 && (
              <tr><td colSpan={4}><div className="empty-state">No hay coristas con ese nombre.</div></td></tr>
            )}
          </tbody>
        </table>
      </div>

      <Toast message={toast} onDone={() => setToast('')} />
    </div>
  );
}
