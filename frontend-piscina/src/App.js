import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

import ListarTipos from './ListarTipos';
import FormularioCadastro from './FormularioCadastro';

import './App.css';

function App() {
  return (
    <Router>
      <nav className="navbar">
        <div className="navbar-content">
          <div className="logo">
            🏊 AquaTicket - Gestão
          </div>

          <div className="nav-links">
            <Link to="/">Ingressos</Link>
            <Link to="/cadastrar">Novo Ingresso</Link>
          </div>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<ListarTipos />} />
        <Route path="/cadastrar" element={<FormularioCadastro />} />
        <Route path="/editar/:id" element={<FormularioCadastro />} />
      </Routes>
    </Router>
  );
}

export default App;