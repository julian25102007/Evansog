import React from 'react';
import { Link } from 'react-router-dom';
import { PROXIMOS_EVENTOS } from '../../data/mockData.js';
import { IconCantos, IconPublicaciones, IconHorario } from '../../components/Icons.jsx';
import WelcomeBanner from '../../components/WelcomeBanner.jsx';
import './Home.css';

export default function Home() {
  return (
    <div>
      <div className="mb-6">
        <WelcomeBanner />
      </div>

      <div className="home-grid">
        <section className="card card-pad">
          <h3 style={{ marginBottom: 16 }}>Próximos eventos</h3>
          <ul className="event-list">
            {PROXIMOS_EVENTOS.map((ev) => (
              <li key={ev.id} className="event-list__item">
                <span className="event-list__dot" />
                <div>
                  <div className="event-list__title">{ev.titulo}</div>
                  <div className="event-list__date">{ev.fecha}</div>
                </div>
              </li>
            ))}
          </ul>
          <Link to="/horario" className="btn btn-ghost btn-sm" style={{ marginTop: 12 }}>
            Ver todos los eventos
          </Link>
        </section>

        <section className="card card-pad">
          <h3 style={{ marginBottom: 16 }}>Accesos rápidos</h3>
          <div className="quick-links">
            <Link to="/cantos" className="quick-link">
              <IconCantos size={18} /> Explorar cantos
            </Link>
            <Link to="/publicaciones" className="quick-link">
              <IconPublicaciones size={18} /> Publicaciones
            </Link>
            <Link to="/horario" className="quick-link">
              <IconHorario size={18} /> Ver horarios
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
