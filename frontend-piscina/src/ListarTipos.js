import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import api from './services/api';
import './App.css';

function ListarTipos() {
  const [tipos, setTipos] = useState([]);

  const carregarDados = () => {
    api.get('/tipos-ingresso')
      .then(response => {
        setTipos(response.data);
      })
      .catch(error => {
        console.error("Erro ao buscar dados:", error);
        alert("Erro ao conectar com o servidor.");
      });
  };

  const deletar = (id) => {
    if (window.confirm("Tem certeza que deseja excluir este item?")) {
      api.delete(`/tipos-ingresso/${id}`)
        .then(() => {
          alert("Item excluído com sucesso!");
          carregarDados();
        })
        .catch(error => {
          console.error(error);
          alert("Erro ao excluir.");
        });
    }
  };

  useEffect(() => {
    carregarDados();
  }, []);

  return (
    <div className="container">
      <h1>Gerenciamento de Ingressos</h1>

      <div className="btn-atualizar-container">
        <Link
          to="/cadastrar"
          className="btn-acao btn-novo"
        >
          ➕ Novo Ingresso
        </Link>

        <button
          onClick={carregarDados}
          className="btn-atualizar"
        >
          🔄 Atualizar Lista
        </button>
      </div>

      <table className="tabela-ingressos">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Valor (R$)</th>
            <th>Tempo (min)</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {tipos.map((tipo) => (
            <tr key={tipo.id}>
              <td>{tipo.id}</td>
              <td>{tipo.nome}</td>
              <td>
                R$ {parseFloat(tipo.valor_base).toFixed(2)}
              </td>
              <td>
                {tipo.tempo_maximo} min
              </td>

              <td className="acoes">
                <Link
                  to={`/editar/${tipo.id}`}
                  className="btn-acao btn-editar"
                >
                  ✏️ Editar
                </Link>

                <button
                  onClick={() => deletar(tipo.id)}
                  className="btn-acao btn-excluir"
                >
                  🗑 Excluir
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ListarTipos;