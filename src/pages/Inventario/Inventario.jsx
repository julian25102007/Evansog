import React, { useState } from 'react';
import { INVENTARIO } from '../../data/mockData.js';
import Modal from '../../components/Modal.jsx';
import Toast from '../../components/Toast.jsx';
import { IconSearch } from '../../components/Icons.jsx';

function badgeClass(estado) {
  if (estado === 'En uso') return 'badge-uso';
  if (estado === 'En buen estado') return 'badge-buen';
  return 'badge-mal';
}

const VACIO = { articulo: '', categoria: '', estado: '', modelo: '' };

export default function Inventario() {
  const [busqueda, setBusqueda] = useState('');
  const [showNuevo, setShowNuevo] = useState(false);
  const [editandoId, setEditandoId] = useState(null);
  const [eliminarId, setEliminarId] = useState(null);
  const [toast, setToast] = useState('');
  const [form, setForm] = useState(VACIO);
  const [inventarioTodo, setInventarioTodo] = useState(INVENTARIO);

  const items = inventarioTodo.filter((i) => i.articulo.toLowerCase().includes(busqueda.toLowerCase()));

  const abrirNuevo = () => {
    setEditandoId(null);
    setForm(VACIO);
    setShowNuevo(true);
  };

  const abrirEditar = (i) => {
    setEditandoId(i.id);
    setForm({ articulo: i.articulo, categoria: i.categoria, estado: i.estado, modelo: i.modelo });
    setShowNuevo(true);
  };

  const handleAgregar = () => {
    const nombreLimpio = form.articulo.trim();
    if (!nombreLimpio) return;
    if (editandoId) {
      setInventarioTodo((prev) =>
        prev.map((i) =>
          i.id === editandoId
            ? { ...i, articulo: nombreLimpio, categoria: form.categoria, estado: form.estado, modelo: form.modelo }
            : i
        )
      );
      setToast('¡Actualizado! El artículo se guardó correctamente.');
    } else {
      setInventarioTodo((prev) => [
        ...prev,
        { id: Date.now(), articulo: nombreLimpio, categoria: form.categoria, estado: form.estado, modelo: form.modelo }
      ]);
      setToast('¡Agregado exitoso! Tu artículo ha sido agregado correctamente.');
    }
    setShowNuevo(false);
    setForm(VACIO);
    setEditandoId(null);
  };

  return (
    <div>
      <div className="page-toolbar">
        <div className="search-input">
          <IconSearch />
          <input placeholder="Buscar Artículos" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
        </div>
        <button className="btn btn-primary" onClick={abrirNuevo}>+ Nuevo Artículo</button>
      </div>

      <div className="table-wrap">
        <table className="evan-table">
          <thead>
            <tr><th>Artículo</th><th>Categoría</th><th>Estado</th><th>Modelo</th><th>Acciones</th></tr>
          </thead>
          <tbody>
            {items.map((i) => (
              <tr key={i.id}>
                <td style={{ fontWeight: 700 }}>{i.articulo}</td>
                <td>{i.categoria}</td>
                <td><span className={`badge ${badgeClass(i.estado)}`}>{i.estado}</span></td>
                <td>{i.modelo}</td>
                <td>
                  <button className="btn btn-ghost btn-sm" style={{ marginRight: 8 }} onClick={() => abrirEditar(i)}>Editar</button>
                  <button className="btn btn-danger btn-sm" onClick={() => setEliminarId(i.id)}>Eliminar</button>
                </td>
              </tr>
            ))}
            {items.length === 0 && (
              <tr><td colSpan={5}><div className="empty-state">No hay artículos que coincidan con tu búsqueda.</div></td></tr>
            )}
          </tbody>
        </table>
      </div>

      {showNuevo && (
        <Modal
          title={editandoId ? 'Editar artículo' : 'Nuevo artículo'}
          onClose={() => setShowNuevo(false)}
          actions={
            <>
              <button className="btn btn-ghost" onClick={() => setShowNuevo(false)}>Cancelar</button>
              <button className="btn btn-primary" onClick={handleAgregar}>{editandoId ? 'Guardar' : 'Agregar'}</button>
            </>
          }
        >
          <div className="field">
            <label>Artículo</label>
            <input maxLength={60} value={form.articulo} onChange={(e) => setForm({ ...form, articulo: e.target.value })} />
            <span className="field-hint">{form.articulo.length}/60 caracteres</span>
          </div>
          <div className="field">
            <label>Categoría</label>
            <select value={form.categoria} onChange={(e) => setForm({ ...form, categoria: e.target.value })}>
              <option value="">Selecciona</option>
              <option>Sonido</option>
              <option>Partituras</option>
              <option>Mobiliario</option>
            </select>
          </div>
          <div className="field">
            <label>Estado</label>
            <select value={form.estado} onChange={(e) => setForm({ ...form, estado: e.target.value })}>
              <option value="">Selecciona</option>
              <option>En uso</option>
              <option>En buen estado</option>
              <option>En mal estado</option>
            </select>
          </div>
          <div className="field">
            <label>Modelo</label>
            <input maxLength={40} value={form.modelo} onChange={(e) => setForm({ ...form, modelo: e.target.value })} />
          </div>
        </Modal>
      )}

      {eliminarId !== null && (
        <Modal
          title="Eliminar"
          onClose={() => setEliminarId(null)}
          actions={
            <>
              <button className="btn btn-ghost" onClick={() => setEliminarId(null)}>Cancelar</button>
              <button
                className="btn btn-danger"
                onClick={() => {
                  setInventarioTodo((prev) => prev.filter((i) => i.id !== eliminarId));
                  setEliminarId(null);
                  setToast('El artículo fue eliminado.');
                }}
              >
                Eliminar
              </button>
            </>
          }
        >
          <p>¿Deseas eliminar este artículo?</p>
        </Modal>
      )}

      <Toast message={toast} onDone={() => setToast('')} />
    </div>
  );
}
