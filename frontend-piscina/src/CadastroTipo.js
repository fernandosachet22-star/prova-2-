import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from './services/api';

function CadastroTipo() {
  const [nome, setNome] = useState('');
  const [valor_base, setValorBase] = useState('');
  const [tempo_maximo, setTempoMaximo] = useState('');
  
  const navigate = useNavigate();
  const { id } = useParams(); 

  
  useEffect(() => {
    if (id) {
      api.get(`/tipos-ingresso/${id}`).then(response => {
        const { nome, valor_base, tempo_maximo } = response.data;
        setNome(nome);
        setValorBase(valor_base);
        setTempoMaximo(tempo_maximo);
      });
    }
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const dados = { nome, valor_base, tempo_maximo };

    try {
      if (id) {
      
        await api.put(`/tipos-ingresso/${id}`, dados);
        alert("Atualizado com sucesso!");
      } else {
       
        await api.post('/tipos-ingresso', dados);
        alert("Cadastro realizado com sucesso!");
      }
      navigate('/'); 
    } catch (error) {
      console.error("Erro ao salvar:", error);
      alert("Erro ao salvar. Verifique o console.");
    }
  };

  return (
    <div className="container">
      <h1>{id ? "Editar Ingresso" : "Cadastrar Novo Ingresso"}</h1>
      <form onSubmit={handleSubmit} className="form-cadastro">
        <label>Nome:</label>
        <input value={nome} onChange={(e) => setNome(e.target.value)} required />
        
        <label>Valor Base (R$):</label>
        <input type="number" step="0.01" value={valor_base} onChange={(e) => setValorBase(e.target.value)} required />
        
        <label>Tempo Máximo (min):</label>
        <input type="number" value={tempo_maximo} onChange={(e) => setTempoMaximo(e.target.value)} required />
        
        <button type="submit" className="btn-salvar">Salvar</button>
        <button type="button" onClick={() => navigate('/')} className="btn-voltar">Voltar</button>
      </form>
    </div>
  );
}

export default CadastroTipo;