const express = require('express');
const router = express.Router();
const Tarefa = require('../models/Tarefa');

// GET /api/tarefas - Listar todas as tarefas (com filtros opcionais)
router.get('/', async (req, res) => {
  try {
    const { estado, dataConlusao, emAberto, status } = req.query;
    const filtro = {};

    // Filtrar por estado
    if (estado) filtro.estado = estado;

    // Filtrar por tarefas em aberto (não concluídas)
    if (emAberto === 'true') {
      filtro.estado = { $ne: 'Concluido' };
    }

    // Filtrar por data de conclusão
    if (dataConlusao) {
      const data = new Date(dataConlusao);
      const dataFim = new Date(dataConlusao);
      dataFim.setDate(dataFim.getDate() + 1);
      filtro.dataConlusao = { $gte: data, $lt: dataFim };
    }

    // Filtrar por status
    if (status) filtro.status = status;

    const tarefas = await Tarefa.find(filtro).sort({ createdAt: -1 });
    res.json({ success: true, data: tarefas, total: tarefas.length });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/tarefas/stats - Estatísticas para o mapa de gestão
router.get('/stats', async (req, res) => {
  try {
    const stats = await Tarefa.aggregate([
      {
        $group: {
          _id: '$estado',
          count: { $sum: 1 }
        }
      }
    ]);

    const statusStats = await Tarefa.aggregate([
      {
        $group: {
          _id: '$status',
          count: { $sum: 1 }
        }
      }
    ]);

    const total = await Tarefa.countDocuments();
    const maisRecente = await Tarefa.findOne().sort({ previsao: -1 }).select('previsao titulo');

    res.json({
      success: true,
      data: {
        porEstado: stats,
        porStatus: statusStats,
        total,
        dataFimProjeto: maisRecente?.previsao || null,
        nomeProjeto: maisRecente?.titulo || null
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/tarefas/:id - Obter uma tarefa
router.get('/:id', async (req, res) => {
  try {
    const tarefa = await Tarefa.findById(req.params.id);
    if (!tarefa) return res.status(404).json({ success: false, message: 'Tarefa não encontrada' });
    res.json({ success: true, data: tarefa });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/tarefas - Criar tarefa
router.post('/', async (req, res) => {
  try {
    const tarefa = new Tarefa(req.body);
    await tarefa.save();
    res.status(201).json({ success: true, data: tarefa, message: 'Tarefa criada com sucesso' });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// PUT /api/tarefas/:id - Atualizar tarefa
router.put('/:id', async (req, res) => {
  try {
    const tarefa = await Tarefa.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!tarefa) return res.status(404).json({ success: false, message: 'Tarefa não encontrada' });
    res.json({ success: true, data: tarefa, message: 'Tarefa atualizada com sucesso' });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// PATCH /api/tarefas/:id/estado - Alterar estado da tarefa
router.patch('/:id/estado', async (req, res) => {
  try {
    const { estado } = req.body;
    const update = { estado };

    if (estado === 'Concluido') {
      update.dataConlusao = new Date();
    } else {
      update.dataConlusao = null;
    }

    const tarefa = await Tarefa.findByIdAndUpdate(
      req.params.id,
      update,
      { new: true, runValidators: true }
    );

    if (!tarefa) return res.status(404).json({ success: false, message: 'Tarefa não encontrada' });
    res.json({ success: true, data: tarefa, message: `Estado alterado para "${estado}"` });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE /api/tarefas/:id - Eliminar tarefa
router.delete('/:id', async (req, res) => {
  try {
    const tarefa = await Tarefa.findByIdAndDelete(req.params.id);
    if (!tarefa) return res.status(404).json({ success: false, message: 'Tarefa não encontrada' });
    res.json({ success: true, message: 'Tarefa eliminada com sucesso' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
