const Venda = require('../models/Venda');

module.exports = {
  async index(req, res) {
    try {
      const vendas = await Venda.findAll();
      return res.json(vendas);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao buscar vendas' });
    }
  },

  async store(req, res) {
    try {
      const { nome_cliente, tipo_ingresso, valor_pago } = req.body;
      const venda = await Venda.create({ nome_cliente, tipo_ingresso, valor_pago });
      return res.status(201).json(venda);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao registrar venda' });
    }
  }
};