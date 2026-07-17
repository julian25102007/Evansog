import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import { IconCoordinador, IconCorista } from '../../components/Icons.jsx';
import './Auth.css';

export default function RoleSelect() {
  const { selectRole } = useAuth();
  const navigate = useNavigate();

  const choose = (role) => {
    selectRole(role);
    navigate('/login');
  };

  return (
    <div className="auth-screen">
      <div className="auth-card auth-card--wide">
        <div className="auth-brand">EVANSONG</div>
        <h2 className="auth-title">Bienvenido</h2>
        <p className="auth-subtitle">Selecciona tu rol para continuar</p>

        <div className="role-grid">
          <button className="role-option" onClick={() => choose('coordinador')}>
            <span className="role-option__icon"><IconCoordinador size={26} /></span>
            <span className="role-option__label">Coordinador</span>
            <span className="role-option__desc">Gestiona cantos, coristas, finanzas e inventario.</span>
          </button>
          <button className="role-option" onClick={() => choose('corista')}>
            <span className="role-option__icon"><IconCorista size={26} /></span>
            <span className="role-option__label">Corista</span>
            <span className="role-option__desc">Consulta el repertorio, el horario y los avisos.</span>
          </button>
        </div>
      </div>
    </div>
  );
}
