import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { ESQUEMAS as ESQUEMAS_INICIALES } from '../../data/mockData.js';
import Modal from '../../components/Modal.jsx';
import Toast from '../../components/Toast.jsx';
import { IconArrowRight, IconSearch, IconTrash, IconX } from '../../components/Icons.jsx';

const MOMENTOS_MISA = ['Entrada', 'Acto penitencial', 'Gloria', 'Aleluya', 'Ofertorio', 'Santo', 'Comunión', 'Salida'];

function filaVacia() {
  return { momento: '', canto: '', confirmado: false };
}

export default function CantosEsquemas() {
  const { isCoordinador } = useAuth();
  const [esquemas, setEsquemas] = useState(ESQUEMAS_INICIALES);
  const [seleccionado, setSeleccionado] = useState(ESQUEMAS_INICIALES[0]);
  const [busqueda, setBusqueda] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editandoId, setEditandoId] = useState(null);
  const [toast, setToast] = useState('');
  const [nombre, setNombre] = useState('');
  const [filas, setFilas] = useState([filaVacia()]);

  const esquemasFiltrados = esquemas.filter((e) => e.nombre.toLowerCase().includes(busqueda.toLowerCase()));

  const abrirNuevo = () => {
    setEditandoId(null);
    setNombre('');
    setFilas([filaVacia()]);
    setShowModal(true);
  };

  const abrirEditar = (e, esq) => {
    e.stopPropagation();
    setEditandoId(esq.id);
    setNombre(esq.nombre);
    setFilas(esq.momentos && esq.momentos.length ? esq.momentos.map((m) => ({ momento: m.momento, canto: m.canto, confirmado: true })) : [filaVacia()]);
    setShowModal(true);
  };

  const handleEliminar = (e, esq) => {
    e.stopPropagation();
    setEsquemas((prev) => prev.filter((x) => x.id !== esq.id));
    if (seleccionado?.id === esq.id) setSeleccionado(null);
    setToast('Esquema eliminado.');
  };

  const agregarMomento = () => {
    const usados = new Set(filas.filter((f) => f.momento).map((f) => f.momento));
    if (usados.size >= MOMENTOS_MISA.length) {
      setToast('Ya agregaste todos los momentos disponibles.');
      return;
    }
    setFilas((prev) => [
      ...prev.map((f) => (f.momento && f.canto.trim() ? { ...f, confirmado: true } : f)),
      filaVacia()
    ]);
  };

  const actualizarFila = (i, campo, valor) => {
    setFilas((prev) => prev.map((f, idx) => (idx === i ? { ...f, [campo]: valor } : f)));
  };

  const confirmarFila = (i) => {
    setFilas((prev) =>
      prev.map((f, idx) => (idx === i && f.momento && f.canto.trim() ? { ...f, confirmado: true } : f))
    );
  };

  const reabrirFila = (i) => {
    setFilas((prev) => prev.map((f, idx) => (idx === i ? { ...f, confirmado: false } : f)));
  };

  const quitarFila = (i) => setFilas((prev) => prev.filter((_, idx) => idx !== i));

  const handleGuardar = () => {
    if (!nombre.trim()) return;
    const momentos = filas
      .filter((f) => f.momento && f.canto)
      .map((f) => ({ momento: f.momento, canto: f.canto, autor: '—' }));
    const resumen = momentos.map((m) => m.momento).join(', ') || 'Sin momentos asignados';

    if (editandoId) {
      setEsquemas((prev) => prev.map((e) => (e.id === editandoId ? { ...e, nombre, resumen, momentos } : e)));
      setToast('¡Actualizado! El esquema se guardó correctamente.');
    } else {
      const nuevo = { id: Date.now(), nombre, resumen, momentos };
      setEsquemas((prev) => [...prev, nuevo]);
      setSeleccionado(nuevo);
      setToast('¡Agregado exitoso! Tu esquema ha sido agregado correctamente.');
    }
    setShowModal(false);
  };

  return (
    <div>
      <div className="page-toolbar">
        <div className="search-input">
          <IconSearch />
          <input placeholder="Buscar Esquema" value={busqueda} onChange={(e) => setBusqueda(e.target.value)} />
        </div>
        {isCoordinador && (
          <button className="btn btn-primary" onClick={abrirNuevo}>+ Nuevo Esquema</button>
        )}
      </div>

      <div className="canto-detail-layout">
        <div className="esquemas-list">
          {esquemasFiltrados.map((esq) => (
            <div
              key={esq.id}
              className="esquema-row"
              style={{ border: seleccionado?.id === esq.id ? '1.5px solid #c9a15a' : undefined, cursor: 'pointer' }}
              onClick={() => setSeleccionado(esq)}
            >
              <div>
                <div className="esquema-row__title">{esq.nombre}</div>
                <div className="esquema-row__desc">{esq.resumen}</div>
                {isCoordinador && (
                  <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                    <button className="btn btn-ghost btn-sm" onClick={(e) => abrirEditar(e, esq)}>Editar</button>
                    <button className="btn btn-ghost btn-sm icon-btn" onClick={(e) => handleEliminar(e, esq)} aria-label="Eliminar esquema" title="Eliminar">
                      <IconTrash size={16} />
                    </button>
                  </div>
                )}
              </div>
              <IconArrowRight size={16} />
            </div>
          ))}
        </div>

        <div className="card card-pad">
          {seleccionado?.momentos?.length ? (
            <>
              <h3 style={{ fontSize: 17, marginBottom: 4 }}>{seleccionado.nombre}</h3>
              <p style={{ fontSize: 13, color: '#8c8272', marginBottom: 16 }}>
                Momentos: {seleccionado.resumen}
              </p>
              <table className="evan-table">
                <thead>
                  <tr><th>Momento</th><th>Canto asignado</th><th>Autor</th></tr>
                </thead>
                <tbody>
                  {seleccionado.momentos.map((m, i) => (
                    <tr key={i}>
                      <td>{m.momento}</td>
                      <td style={{ fontWeight: 700 }}>{m.canto}</td>
                      <td>{m.autor}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </>
          ) : (
            <div className="empty-state">
              <h3>Sin detalle</h3>
              <p>Este esquema aún no tiene cantos asignados por momento.</p>
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <Modal
          title={editandoId ? 'Editar esquema' : 'Nuevo esquema'}
          onClose={() => setShowModal(false)}
          actions={
            <>
              <button className="btn btn-ghost" onClick={() => setShowModal(false)}>Cancelar</button>
              <button className="btn btn-primary" onClick={handleGuardar}>{editandoId ? 'Guardar' : 'Agregar'}</button>
            </>
          }
        >
          <div className="field">
            <label>Nombre del esquema</label>
            <input
              placeholder="Ingrese el nombre de la lista"
              value={nombre}
              maxLength={60}
              onChange={(e) => setNombre(e.target.value)}
            />
            <span className="field-hint">{nombre.length}/60 caracteres</span>
          </div>

          <button type="button" className="btn-add-momento" onClick={agregarMomento}>
            + Agregar momento
          </button>

          {filas.map((fila, i) =>
            fila.confirmado ? (
              <div className="momento-chip" key={i}>
                <button
                  type="button"
                  className="momento-chip__label"
                  onClick={() => reabrirFila(i)}
                  title="Editar"
                >
                  {fila.momento}: {fila.canto}
                </button>
                <button type="button" className="momento-chip__remove" onClick={() => quitarFila(i)} aria-label="Quitar momento">×</button>
              </div>
            ) : (
              <div
                className="momento-card"
                key={i}
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) confirmarFila(i);
                }}
              >
                <button type="button" className="momento-card__remove" onClick={() => quitarFila(i)} aria-label="Quitar momento" title="Descartar">
                  <IconX size={12} />
                </button>
                <div className="momento-card__fields">
                  <div className="field">
                    <label>Momento misa</label>
                    <select value={fila.momento} onChange={(e) => actualizarFila(i, 'momento', e.target.value)}>
                      <option value="">Seleccione el momento misa</option>
                      {MOMENTOS_MISA.filter(
                        (m) => m === fila.momento || !filas.some((f, idx) => idx !== i && f.momento === m)
                      ).map((m) => <option key={m} value={m}>{m}</option>)}
                    </select>
                  </div>
                  <div className="field">
                    <label>Canto</label>
                    <div className="search-input">
                      <IconSearch />
                      <input
                        placeholder="Buscar canto"
                        value={fila.canto}
                        onChange={(e) => actualizarFila(i, 'canto', e.target.value)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            confirmarFila(i);
                          }
                        }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )
          )}
        </Modal>
      )}

      <Toast message={toast} onDone={() => setToast('')} />
    </div>
  );
}
