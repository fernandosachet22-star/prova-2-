const { Acesso, TipoIngresso } = require('../models/index');

module.exports = {
  
  async findAll(req, res) {
    const acessos = await Acesso.findAll({ include: ['tipo_ingresso'] });
    return res.json(acessos);
  },

  
  async show(req, res) {
    const { id } = req.params;
    const acesso = await Acesso.findByPk(id, { include: ['tipo_ingresso'] });
    if (!acesso) return res.status(404).json({ error: 'Acesso não encontrado' });
    return res.json(acesso);
  },

  
  async create(req, res) {
    const { nome_usuario, data_hora_entrada, tipo_ingresso_id } = req.body;
    const acesso = await Acesso.create({ nome_usuario, data_hora_entrada, tipo_ingresso_id });
    return res.status(201).json(acesso);
  },

  
  async finalizarAcesso(req, res) {
    const { id } = req.params;
    const { data_hora_saida } = req.body;
    const acesso = await Acesso.findByPk(id, { include: ['tipo_ingresso'] });
    
    if (!acesso) return res.status(404).json({ error: 'Acesso não encontrado' });
    
   
    const entrada = new Date(acesso.data_hora_entrada);
    const saida = new Date(data_hora_saida);
    const diffHoras = (saida - entrada) / (1000 * 60 * 60);
    let valorTotal = parseFloat(acesso.tipo_ingresso.valor_base);
    
    if (diffHoras > acesso.tipo_ingresso.tempo_maximo) {
      const horasExcedentes = diffHoras - acesso.tipo_ingresso.tempo_maximo;
      valorTotal += (horasExcedentes * (acesso.tipo_ingresso.valor_base * 0.1));
    }

    await acesso.update({ data_hora_saida, valor_total: valorTotal.toFixed(2) });
    return res.json({ acesso, valor_total: valorTotal.toFixed(2) });
  },

  
  async delete(req, res) {
    const { id } = req.params;
    const acesso = await Acesso.findByPk(id);
    if (!acesso) return res.status(404).json({ error: 'Acesso não encontrado' });
    await acesso.destroy();
    return res.json({ message: 'Acesso excluído' });
  }
};