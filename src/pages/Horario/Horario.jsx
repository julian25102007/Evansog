import React, { useMemo, useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import { EVENTOS } from '../../data/mockData.js';
import Modal from '../../components/Modal.jsx';
import Toast from '../../components/Toast.jsx';
import { IconArrowLeft, IconArrowRight } from '../../components/Icons.jsx';
import './Horario.css';

const DIAS = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
const NOMBRES_MESES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

export default function Horario() {
  const { isCoordinador } = useAuth();

  // Junio 2026 (mes 5, índice basado en 0) para coincidir con los datos de ejemplo
  const [año, setAño] = useState(2026);
  const [mesIndex, setMesIndex] = useState(5);

  const [eventos, setEventos] = useState(EVENTOS);
  const [seleccionado, setSeleccionado] = useState(null);
  const [asistencia, setAsistencia] = useState(null); // 'si' | 'no' | null
  const [confirmando, setConfirmando] = useState(null); // 'si' | 'no' | null
  const [showNuevo, setShowNuevo] = useState(false);
  const [editandoId, setEditandoId] = useState(null);
  const [toast, setToast] = useState('');
  const [nuevoEvento, setNuevoEvento] = useState({ titulo: '', ubicacion: '', descripcion: '', hora: '', dia: '1' });

  const mesLabel = `${NOMBRES_MESES[mesIndex]} ${año}`;

  const diasEnMes = useMemo(() => new Date(año, mesIndex + 1, 0).getDate(), [año, mesIndex]);
  const primerDiaSemana = useMemo(() => new Date(año, mesIndex, 1).getDay(), [año, mesIndex]);

  const celdas = useMemo(() => {
    const arr = [];
    for (let i = 0; i < primerDiaSemana; i++) arr.push(null);
    for (let d = 1; d <= diasEnMes; d++) arr.push(d);
    return arr;
  }, [diasEnMes, primerDiaSemana]);

  const eventosPorDia = (dia) => eventos.filter((e) => e.dia === dia && e.mes === mesLabel);

  const irMesAnterior = () => {
    setSeleccionado(null);
    if (mesIndex === 0) {
      setMesIndex(11);
      setAño((a) => a - 1);
    } else {
      setMesIndex((m) => m - 1);
    }
  };

  const irMesSiguiente = () => {
    setSeleccionado(null);
    if (mesIndex === 11) {
      setMesIndex(0);
      setAño((a) => a + 1);
    } else {
      setMesIndex((m) => m + 1);
    }
  };

  const confirmar = (tipo) => {
    setAsistencia(tipo);
    setConfirmando(null);
    setToast(tipo === 'si' ? 'Asistencia confirmada' : 'Inasistencia confirmada');
  };

  const abrirNuevo = () => {
    setEditandoId(null);
    setNuevoEvento({ titulo: '', ubicacion: '', descripcion: '', hora: '', dia: '1' });
    setShowNuevo(true);
  };

  const abrirEditar = (ev) => {
    setEditandoId(ev.id);
    setNuevoEvento({
      titulo: ev.titulo,
      ubicacion: ev.ubicacion || '',
      descripcion: ev.descripcion || '',
      hora: ev.hora,
      dia: String(ev.dia)
    });
    setShowNuevo(true);
  };

  const handleEliminarEvento = (ev) => {
    setEventos((prev) => prev.filter((e) => e.id !== ev.id));
    setSeleccionado(null);
    setToast('Evento eliminado.');
  };

  const handleAgregarEvento = () => {
    if (!nuevoEvento.titulo.trim()) return;
    const dia = Math.min(Math.max(parseInt(nuevoEvento.dia, 10) || 1, 1), diasEnMes);

    if (editandoId) {
      setEventos((prev) =>
        prev.map((e) =>
          e.id === editandoId
            ? {
                ...e,
                dia,
                titulo: nuevoEvento.titulo,
                ubicacion: nuevoEvento.ubicacion,
                descripcion: nuevoEvento.descripcion,
                hora: nuevoEvento.hora || '—'
              }
            : e
        )
      );
      setToast('¡Actualizado! El evento se guardó correctamente.');
    } else {
      setEventos((prev) => [
        ...prev,
        {
          id: Date.now(),
          dia,
          mes: mesLabel,
          titulo: nuevoEvento.titulo,
          ubicacion: nuevoEvento.ubicacion,
          descripcion: nuevoEvento.descripcion,
          hora: nuevoEvento.hora || '—'
        }
      ]);
      setToast(`¡Agendado! Se agregó al día ${dia} de ${mesLabel}.`);
    }

    setShowNuevo(false);
    setEditandoId(null);
    setNuevoEvento({ titulo: '', ubicacion: '', descripcion: '', hora: '', dia: '1' });
  };

  return (
    <div>
      <div className="calendar-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button className="btn btn-ghost btn-sm" onClick={irMesAnterior} aria-label="Mes anterior">
            <IconArrowLeft size={16} />
          </button>
          <h3 style={{ minWidth: 180, textAlign: 'center' }}>{mesLabel}</h3>
          <button className="btn btn-ghost btn-sm" onClick={irMesSiguiente} aria-label="Mes siguiente">
            <IconArrowRight size={16} />
          </button>
        </div>
        {isCoordinador && (
          <button className="btn btn-primary" onClick={abrirNuevo}>+ Nuevo Horario</button>
        )}
      </div>

      <div className="calendar-grid">
        {DIAS.map((d) => (
          <div className="calendar-day-name" key={d}>{d}</div>
        ))}
        {celdas.map((dia, i) => (
          <div
            key={i}
            className={'calendar-cell' + (dia === null ? ' is-empty' : '')}
            onClick={() => {
              if (dia === null) return;
              const evs = eventosPorDia(dia);
              if (evs.length) {
                setSeleccionado(evs[0]);
                setAsistencia(null);
              }
            }}
          >
            {dia !== null && (
              <>
                <span className="calendar-cell__num">{dia}</span>
                {eventosPorDia(dia).map((ev) => (
                  <span className="calendar-event" key={ev.id}>{ev.titulo} · {ev.hora}</span>
                ))}
              </>
            )}
          </div>
        ))}
      </div>

      {seleccionado && (
        <div className="card card-pad event-detail-card">
          <h3 style={{ marginBottom: 6 }}>{seleccionado.titulo}</h3>
          <p style={{ fontSize: 13, color: '#8c8272', marginBottom: 4 }}>
            {seleccionado.dia} de {seleccionado.mes} · {seleccionado.hora}
          </p>
          {seleccionado.ubicacion && (
            <p style={{ fontSize: 14, marginTop: 12 }}>
              <strong>Ubicación:</strong> {seleccionado.ubicacion}
            </p>
          )}
          {seleccionado.descripcion ? (
            <p style={{ fontSize: 14, marginTop: 8 }}>
              <strong>Descripción del evento:</strong> {seleccionado.descripcion}
            </p>
          ) : (
            <p style={{ fontSize: 14, marginTop: 8 }}>
              Ensayo de repertorio para la próxima celebración. Se solicita puntualidad.
            </p>
          )}

          {isCoordinador ? (
            <div className="attendance-actions">
              <button className="btn btn-ghost btn-sm" onClick={() => abrirEditar(seleccionado)}>Editar</button>
              <button className="btn btn-ghost btn-sm" onClick={() => handleEliminarEvento(seleccionado)}>Eliminar</button>
            </div>
          ) : (
            <div className="attendance-actions">
              {asistencia ? (
                <span className="badge badge-buen">
                  {asistencia === 'si' ? 'Asistencia confirmada' : 'Inasistencia confirmada'}
                </span>
              ) : (
                <>
                  <button className="btn btn-primary btn-sm" onClick={() => setConfirmando('si')}>Confirmar asistencia</button>
                  <button className="btn btn-ghost btn-sm" onClick={() => setConfirmando('no')}>No podré asistir</button>
                </>
              )}
            </div>
          )}
        </div>
      )}

      {confirmando && (
        <Modal
          title={confirmando === 'si' ? '¿Confirmar asistencia?' : '¿Confirmar inasistencia?'}
          onClose={() => setConfirmando(null)}
          actions={
            <>
              <button className="btn btn-ghost" onClick={() => setConfirmando(null)}>Cancelar</button>
              <button className="btn btn-primary" onClick={() => confirmar(confirmando)}>Confirmar</button>
            </>
          }
        >
          <p style={{ fontSize: 14, color: '#5c5347' }}>
            Esta acción quedará registrada para el coordinador del coro.
          </p>
        </Modal>
      )}

      {showNuevo && (
        <Modal
          title={editandoId ? 'Editar evento' : 'Nuevo evento'}
          onClose={() => setShowNuevo(false)}
          actions={
            <>
              <button className="btn btn-ghost" onClick={() => setShowNuevo(false)}>Cancelar</button>
              <button className="btn btn-primary" onClick={handleAgregarEvento}>{editandoId ? 'Guardar' : 'Agregar'}</button>
            </>
          }
        >
          <div className="field">
            <label>Nombre del evento</label>
            <input
              placeholder="Ej. Ensayo general"
              maxLength={60}
              value={nuevoEvento.titulo}
              onChange={(e) => setNuevoEvento({ ...nuevoEvento, titulo: e.target.value })}
            />
          </div>
          <div className="field">
            <label>Ubicación</label>
            <input
              placeholder="Ej. Salón parroquial"
              maxLength={100}
              value={nuevoEvento.ubicacion}
              onChange={(e) => setNuevoEvento({ ...nuevoEvento, ubicacion: e.target.value })}
            />
          </div>
          <div className="field">
            <label>Descripción del evento</label>
            <textarea
              rows={3}
              maxLength={300}
              placeholder="Ej. Ensayo de repertorio para la próxima celebración."
              value={nuevoEvento.descripcion}
              onChange={(e) => setNuevoEvento({ ...nuevoEvento, descripcion: e.target.value })}
            />
            <span className="field-hint">{nuevoEvento.descripcion.length}/300 caracteres</span>
          </div>
          <div className="field">
            <label>Día ({mesLabel})</label>
            <select
              value={nuevoEvento.dia}
              onChange={(e) => setNuevoEvento({ ...nuevoEvento, dia: e.target.value })}
            >
              {Array.from({ length: diasEnMes }, (_, i) => i + 1).map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
          <div className="field">
            <label>Hora</label>
            <input
              type="time"
              value={nuevoEvento.hora}
              onChange={(e) => setNuevoEvento({ ...nuevoEvento, hora: e.target.value })}
            />
          </div>
        </Modal>
      )}

      <Toast message={toast} onDone={() => setToast('')} />
    </div>
  );
}
