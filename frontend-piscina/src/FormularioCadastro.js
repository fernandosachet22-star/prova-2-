import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const FormularioCadastro = () => {
  const navigate = useNavigate();
  const { id } = useParams();

  const precosPorTipo = {
    'Infantil': '10.00',
    'Adulto': '20.00',
    'Comum': '15.00',
    'VIP': '50.00'
  };

  const [formData, setFormData] = useState({
    nome: '',
    tipo: 'Comum',
    valor_base: '15.00',
    tempo_maximo: '60'
  });

 
  useEffect(() => {
    if (id) {
      axios.get(`http://localhost:3000/tipos-ingresso/${id}`)
        .then(res => setFormData(res.data))
        .catch(err => console.error("Erro ao carregar dados:", err));
    }
  }, [id]);

  const handleTipoChange = (e) => {
    const novoTipo = e.target.value;
    setFormData({
      ...formData,
      tipo: novoTipo,
      valor_base: precosPorTipo[novoTipo]
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (id) {
        
        await axios.put(`http://localhost:3000/tipos-ingresso/${id}`, formData);
        alert('Cadastro atualizado com sucesso!');
      } else {
        
        await axios.post('http://localhost:3000/tipos-ingresso', formData);
        alert('Cadastrado com sucesso!');
      }
      navigate('/');
    } catch (error) {
      console.error("Erro ao salvar:", error);
      alert('Erro ao salvar. Verifique o terminal.');
    }
  };

  return (
    <div className="container">
      <h1>{id ? 'Editar Ingresso' : 'Cadastrar Novo Ingresso'}</h1>
      <form onSubmit={handleSubmit}>
        <label>Nome do Cliente:</label>
        <input 
          type="text" 
          value={formData.nome} 
          onChange={(e) => setFormData({...formData, nome: e.target.value})} 
          required 
        />

        <label>Tipo de Ingresso:</label>
        <select 
          value={formData.tipo} 
          onChange={handleTipoChange}
          className="input"
        >
          <option value="Infantil">Infantil</option>
          <option value="Adulto">Adulto</option>
          <option value="Comum">Comum</option>
          <option value="VIP">VIP</option>
        </select>

        <label>Valor (R$):</label>
        <input 
          type="number" 
          step="0.01"
          value={formData.valor_base} 
          onChange={(e) => setFormData({...formData, valor_base: e.target.value})} 
          required 
        />

        <label>Tempo Máximo (minutos):</label>
        <input 
          type="number" 
          value={formData.tempo_maximo} 
          onChange={(e) => setFormData({...formData, tempo_maximo: e.target.value})} 
          required 
        />

        <button type="submit" className="btn-novo">
          {id ? 'Atualizar Ingresso' : 'Salvar Ingresso'}
        </button>
      </form>
    </div>
  );
};

export default FormularioCadastro;