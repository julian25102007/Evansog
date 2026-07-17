import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { FINANZAS } from '../../data/mockData.js';
import Modal from '../../components/Modal.jsx';
import Toast from '../../components/Toast.jsx';

const fmt = (n) => `$${n.toLocaleString('es-MX')}`;

export default function Finanzas() {
  const { isCoordinador } = useAuth();

  const [tab, setTab] = useState('Ingresos');
  const [showNuevo, setShowNuevo] = useState(false);
  const [toast, setToast] = useState('');
  const [form, setForm] = useState({ fecha: '', concepto: '', monto: '' });
  const [todosMovimientos, setTodosMovimientos] = useState(FINANZAS.movimientos);
  const [editandoId, setEditandoId] = useState(null);
  const [eliminando, setEliminando] = useState(null);

  const movimientos = todosMovimientos.filter((m) => m.tipo === tab);

  const abrirNuevo = () => {
    setEditandoId(null);
    setForm({ fecha: '', concepto: '', monto: '' });
    setShowNuevo(true);
  };

  const abrirEditar = (m) => {
    setEditandoId(m.id);
    setForm({ fecha: m.fecha, concepto: m.concepto, monto: String(m.monto) });
    setShowNuevo(true);
  };

  const handleAgregar = () => {
    if (!form.concepto.trim() || !form.monto) return;
    if (editandoId) {
      setTodosMovimientos((prev) =>
        prev.map((m) =>
          m.id === editandoId
            ? { ...m, fecha: form.fecha, concepto: form.concepto, monto: Number(form.monto) }
            : m
        )
      );
      setToast(`¡Actualizado! El ${tab === 'Ingresos' ? 'ingreso' : 'egreso'} se guardó correctamente.`);
    } else {
      setTodosMovimientos((prev) => [
        ...prev,
        { id: Date.now(), tipo: tab, fecha: form.fecha, concepto: form.concepto, monto: Number(form.monto) }
      ]);
      setToast(`¡Agregado exitoso! Tu ${tab === 'Ingresos' ? 'ingreso' : 'egreso'} ha sido registrado correctamente.`);
    }
    setShowNuevo(false);
    setEditandoId(null);
    setForm({ fecha: '', concepto: '', monto: '' });
  };

  const handleEliminar = (m) => {
    setTodosMovimientos((prev) => prev.filter((x) => x.id !== m.id));
    setEliminando(null);
    setToast(`${m.tipo === 'Ingresos' ? 'Ingreso' : 'Egreso'} eliminado.`);
  };

  return (
    <div>
      <div className="stats-grid">
        <div className="stat-card">
          <span className="stat-card__label">Total de ingresos</span>
          <span className="stat-card__value positive">{fmt(FINANZAS.totalIngresos)}</span>
        </div>
        <div className="stat-card">
          <span className="stat-card__label">Total de egresos</span>
          <span className="stat-card__value negative">{fmt(FINANZAS.totalEgresos)}</span>
        </div>
        <div className="stat-card">
          <span className="stat-card__label">Balance</span>
          <span className="stat-card__value">{fmt(FINANZAS.balance)}</span>
        </div>
      </div>

      <div className="page-toolbar">
        <div className="cantos-tabs" style={{ marginBottom: 0, border: 'none' }}>
          <button className={'cantos-tab' + (tab === 'Ingresos' ? ' is-active' : '')} onClick={() => setTab('Ingresos')}>Ingresos</button>
          <button className={'cantos-tab' + (tab === 'Egresos' ? ' is-active' : '')} onClick={() => setTab('Egresos')}>Egresos</button>
        </div>
        <button className="btn btn-primary" onClick={abrirNuevo}>
          + Nuevo {tab === 'Ingresos' ? 'Ingreso' : 'Egreso'}
        </button>
      </div>

      <div className="table-wrap">
        <table className="evan-table">
          <thead><tr><th>Fecha</th><th>Tipo</th><th>Concepto</th><th>Monto</th><th>Acciones</th></tr></thead>
          <tbody>
            {movimientos.map((m) => (
              <tr key={m.id}>
                <td>{m.fecha}</td>
                <td>{m.tipo}</td>
                <td>{m.concepto}</td>
                <td style={{ fontWeight: 700 }}>{fmt(m.monto)}</td>
                <td style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                  {isCoordinador && (
                    <>
                      <button className="btn btn-ghost btn-sm" onClick={() => abrirEditar(m)}>Editar</button>
                      <button className="btn btn-ghost btn-sm" onClick={() => setEliminando(m)}>Eliminar</button>
                    </>
                  )}
                </td>
              </tr>
            ))}
            {movimientos.length === 0 && (
              <tr><td colSpan={5}><div className="empty-state">Sin movimientos registrados este mes.</div></td></tr>
            )}
          </tbody>
        </table>
      </div>

      {showNuevo && (
        <Modal
          title={editandoId ? `Editar ${tab === 'Ingresos' ? 'ingreso' : 'egreso'}` : `Nuevo ${tab === 'Ingresos' ? 'ingreso' : 'egreso'}`}
          onClose={() => setShowNuevo(false)}
          actions={
            <>
              <button className="btn btn-ghost" onClick={() => setShowNuevo(false)}>Cancelar</button>
              <button className="btn btn-primary" onClick={handleAgregar}>{editandoId ? 'Guardar' : 'Agregar'}</button>
            </>
          }
        >
          <div className="field"><label>Fecha</label><input type="date" value={form.fecha} onChange={(e) => setForm({ ...form, fecha: e.target.value })} /></div>
          <div className="field"><label>Concepto</label><input maxLength={80} value={form.concepto} onChange={(e) => setForm({ ...form, concepto: e.target.value })} /></div>
          <div className="field"><label>Monto</label><input type="number" value={form.monto} onChange={(e) => setForm({ ...form, monto: e.target.value })} /></div>
        </Modal>
      )}

      {eliminando && (
        <Modal
          title="Eliminar movimiento"
          onClose={() => setEliminando(null)}
          actions={
            <>
              <button className="btn btn-ghost" onClick={() => setEliminando(null)}>Cancelar</button>
              <button className="btn btn-danger" onClick={() => handleEliminar(eliminando)}>Eliminar</button>
            </>
          }
        >
          <p>¿Estás seguro que quieres eliminar este movimiento?</p>
        </Modal>
      )}

      <Toast message={toast} onDone={() => setToast('')} />
    </div>
  );
}
