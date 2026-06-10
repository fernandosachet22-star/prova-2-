const TipoIngresso = require('../models/TipoIngresso');

module.exports = {
  async index(req, res) {
    try {
      const tipos = await TipoIngresso.findAll();
      return res.json(tipos);
    } catch (error) {
      console.error("Erro no index:", error);
      return res.status(500).json({ error: 'Erro ao buscar dados' });
    }
  },

  async show(req, res) {
    try {
      const { id } = req.params;
      const tipo = await TipoIngresso.findByPk(id);
      if (!tipo) return res.status(404).json({ error: 'Não encontrado' });
      return res.json(tipo);
    } catch (error) {
      console.error("Erro no show:", error);
      return res.status(500).json({ error: 'Erro ao buscar item' });
    }
  },

  async store(req, res) {
    try {
      const { nome, valor_base, tempo_maximo } = req.body;
      const tipo = await TipoIngresso.create({ nome, valor_base, tempo_maximo });
      return res.status(201).json(tipo);
    } catch (error) {
      console.error("Erro no store:", error);
      return res.status(500).json({ error: 'Erro ao cadastrar' });
    }
  },

  async update(req, res) {
    try {
      const { id } = req.params;
      const { nome, valor_base, tempo_maximo } = req.body;
      const tipo = await TipoIngresso.findByPk(id);
      if (!tipo) return res.status(404).json({ error: 'Não encontrado' });
      await tipo.update({ nome, valor_base, tempo_maximo });
      return res.json(tipo);
    } catch (error) {
      console.error("Erro no update:", error);
      return res.status(500).json({ error: 'Erro ao atualizar' });
    }
  },

  async delete(req, res) {
    try {
      const { id } = req.params;
      console.log("Tentando excluir ID:", id);
      
      const tipo = await TipoIngresso.findByPk(id);
      if (!tipo) {
        return res.status(404).json({ error: 'Não encontrado' });
      }

      await tipo.destroy();
      console.log("Exclusão concluída com sucesso!");
      return res.json({ message: 'Excluído' });

    } catch (error) {
      
      console.error("!!! ERRO CRÍTICO NO DELETE !!!");
      console.error("Detalhes do erro:", error);
      return res.status(500).json({ 
        error: 'Erro interno ao excluir', 
        details: error.message 
      });
    }
  }
};