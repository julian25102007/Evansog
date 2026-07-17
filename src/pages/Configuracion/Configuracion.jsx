import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext.jsx';
import Modal from '../../components/Modal.jsx';
import Toast from '../../components/Toast.jsx';
import './Configuracion.css';

export default function Configuracion() {
  const { user, role, isCoordinador, logout, updateUser } = useAuth();

  const [editando, setEditando] = useState(false);
  const [nombre, setNombre] = useState(user?.nombre || '');
  const [telefono, setTelefono] = useState(user?.telefono || '');

  const [showLogout, setShowLogout] = useState(false);
  const [toast, setToast] = useState('');

  const guardarPerfil = () => {
    updateUser({ nombre, telefono });
    setEditando(false);
    setToast('Cambios guardados');
  };

  return (
    <div className="profile-layout">
      <div className="card card-pad">
        <h3 style={{ marginBottom: 20 }}>Perfil</h3>

        {!editando ? (
          <>
            <div className="profile-row"><span className="profile-row__label">Rol</span><span className="profile-row__value">{isCoordinador ? 'Coordinador' : 'Corista'}</span></div>
            <div className="profile-row"><span className="profile-row__label">Nombre</span><span className="profile-row__value">{user?.nombre}</span></div>
            <div className="profile-row"><span className="profile-row__label">Teléfono</span><span className="profile-row__value">{user?.telefono}</span></div>
            <div className="profile-row"><span className="profile-row__label">Correo electrónico</span><span className="profile-row__value">{user?.correo}</span></div>
            <div className="profile-row"><span className="profile-row__label">Fecha de registro</span><span className="profile-row__value">{user?.fechaRegistro}</span></div>
            <button className="btn btn-ghost" style={{ marginTop: 16 }} onClick={() => setEditando(true)}>Editar perfil</button>
          </>
        ) : (
          <>
            <p style={{ fontSize: 13, color: '#8c8272', marginBottom: 16 }}>
              Actualiza tu información personal. Los cambios se reflejarán en tu perfil.
            </p>
            <div className="field"><label>Nombre</label><input value={nombre} onChange={(e) => setNombre(e.target.value)} /></div>
            <div className="field"><label>Teléfono</label><input value={telefono} onChange={(e) => setTelefono(e.target.value)} /></div>
            <div style={{ display: 'flex', gap: 10 }}>
              <button className="btn btn-ghost" onClick={() => setEditando(false)}>Cancelar</button>
              <button className="btn btn-primary" onClick={guardarPerfil}>Guardar cambios</button>
            </div>
          </>
        )}

        <div className="danger-zone">
          <button className="btn btn-danger" onClick={() => setShowLogout(true)}>Cerrar sesión</button>
        </div>
      </div>

      {showLogout && (
        <Modal
          title="Cerrar sesión"
          onClose={() => setShowLogout(false)}
          actions={
            <>
              <button className="btn btn-ghost" onClick={() => setShowLogout(false)}>Cancelar</button>
              <button className="btn btn-danger" onClick={logout}>Cerrar sesión</button>
            </>
          }
        >
          <p>¿Estás seguro que quieres cerrar tu sesión?</p>
        </Modal>
      )}

      <Toast message={toast} onDone={() => setToast('')} />
    </div>
  );
}
