const express = require('express');
const router = express.Router();
const Atribuicao = require('../models/Atribuicao');

// GET /api/atribuicoes - Listar todas as atribuições com dados populados
router.get('/', async (req, res) => {
  try {
    const atribuicoes = await Atribuicao.find()
      .populate('tarefa', 'titulo estado status previsao dataConlusao')
      .populate('colaborador', 'primeiroNome ultimoNome sigla')
      .sort({ createdAt: -1 });

    res.json({ success: true, data: atribuicoes, total: atribuicoes.length });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/atribuicoes/colaborador/:id - Tarefas de um colaborador
router.get('/colaborador/:id', async (req, res) => {
  try {
    const atribuicoes = await Atribuicao.find({ colaborador: req.params.id })
      .populate('tarefa', 'titulo estado status previsao dataConlusao')
      .populate('colaborador', 'primeiroNome ultimoNome sigla');

    res.json({ success: true, data: atribuicoes });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/atribuicoes - Atribuir tarefa a colaborador
router.post('/', async (req, res) => {
  try {
    const { tarefaId, colaboradorId } = req.body;

    const atribuicao = new Atribuicao({
      tarefa: tarefaId,
      colaborador: colaboradorId
    });

    await atribuicao.save();

    const populada = await Atribuicao.findById(atribuicao._id)
      .populate('tarefa', 'titulo estado status previsao dataConlusao')
      .populate('colaborador', 'primeiroNome ultimoNome sigla');

    res.status(201).json({ success: true, data: populada, message: 'Tarefa atribuída com sucesso' });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ success: false, message: 'Esta tarefa já está atribuída a este colaborador' });
    }
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE /api/atribuicoes/:id - Remover atribuição
router.delete('/:id', async (req, res) => {
  try {
    const atribuicao = await Atribuicao.findByIdAndDelete(req.params.id);
    if (!atribuicao) return res.status(404).json({ success: false, message: 'Atribuição não encontrada' });
    res.json({ success: true, message: 'Atribuição removida com sucesso' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
