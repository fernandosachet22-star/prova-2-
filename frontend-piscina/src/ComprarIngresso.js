import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const ComprarIngresso = () => {
  const [ingressos, setIngressos] = useState([]);
  const [formData, setFormData] = useState({ nome_cliente: '', tipo_ingresso: '', valor_pago: '' });
  const navigate = useNavigate();

  useEffect(() => {
    axios.get('http://localhost:3000/tipos-ingresso').then(res => setIngressos(res.data));
  }, []);

  const handleSelect = (e) => {
    const selected = ingressos.find(i => i.nome === e.target.value);
    if(selected) {
        setFormData({ ...formData, tipo_ingresso: selected.nome, valor_pago: selected.valor_base });
    }
  };

  const handleCompra = async (e) => {
    e.preventDefault();
    try {
        await axios.post('http://localhost:3000/vendas', formData);
        alert('Compra realizada com sucesso!');
        navigate('/');
    } catch (error) {
        alert('Erro ao realizar compra.');
    }
  };

  return (
    <div className="container">
      <h1>Comprar Ingresso</h1>
      <form onSubmit={handleCompra}>
        <label>Nome do Cliente:</label>
        <input type="text" onChange={(e) => setFormData({...formData, nome_cliente: e.target.value})} required />
        <label>Selecione o Tipo:</label>
        <select onChange={handleSelect} required>
          <option value="">Escolha...</option>
          {ingressos.map(i => <option key={i.id} value={i.nome}>{i.nome} - R$ {i.valor_base}</option>)}
        </select>
        <button type="submit">Finalizar Compra</button>
      </form>
    </div>
  );
};

export default ComprarIngresso;