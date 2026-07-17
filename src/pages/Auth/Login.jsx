import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext.jsx';
import Toast from '../../components/Toast.jsx';
import AuthLayout from '../../components/AuthLayout.jsx';
import './Auth.css';

export default function Login() {
  const { login, role } = useAuth();
  const navigate = useNavigate();

  const [correo, setCorreo] = useState('');
  const [contrasena, setContrasena] = useState('');
  const [errors, setErrors] = useState({});
  const [showToast, setShowToast] = useState(false);

  const validate = () => {
    const next = {};
    if (!correo.trim()) next.correo = 'El correo electrónico es obligatorio.';
    else if (!/^\S+@\S+\.\S+$/.test(correo)) next.correo = 'Ingresa un correo electrónico válido.';
    if (!contrasena) next.contrasena = 'La contraseña es obligatoria.';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;
    setShowToast(true);
    login(correo);
    setTimeout(() => navigate('/inicio'), 900);
  };

  return (
    <AuthLayout>
      <div className="auth-card">
        <h2 className="auth-title">Iniciar sesión</h2>
        <p className="auth-subtitle">
          Accediendo como <strong>{role === 'coordinador' ? 'Coordinador' : 'Corista'}</strong>
        </p>

        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className="field">
            <label htmlFor="correo">Correo Electrónico</label>
            <input
              id="correo"
              type="email"
              placeholder="Ingrese su correo electrónico"
              value={correo}
              onChange={(e) => setCorreo(e.target.value)}
            />
            {errors.correo && <span className="field-error">{errors.correo}</span>}
          </div>

          <div className="field">
            <label htmlFor="contrasena">Contraseña</label>
            <input
              id="contrasena"
              type="password"
              placeholder="Ingrese su contraseña"
              value={contrasena}
              onChange={(e) => setContrasena(e.target.value)}
            />
            {errors.contrasena && <span className="field-error">{errors.contrasena}</span>}
          </div>

          <Link to="/registro" className="auth-forgot">
            ¿Olvidaste tu contraseña?
          </Link>

          <button type="submit" className="btn btn-primary auth-submit">
            Iniciar Sesión
          </button>
        </form>

        <p className="auth-footer-link">
          ¿No tienes una cuenta? <Link to="/registro">Regístrate</Link>
        </p>
      </div>

      {showToast && <Toast message="¡Bienvenido! Inicio de sesión exitoso." onDone={() => setShowToast(false)} />}
    </AuthLayout>
  );
}
