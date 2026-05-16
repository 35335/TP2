const express = require('express');
const router = express.Router();
const Colaborador = require('../models/Colaborador');

// GET /api/colaboradores
router.get('/', async (req, res) => {
  try {
    const colaboradores = await Colaborador.find().sort({ primeiroNome: 1 });
    res.json({ success: true, data: colaboradores, total: colaboradores.length });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// GET /api/colaboradores/:id
router.get('/:id', async (req, res) => {
  try {
    const colaborador = await Colaborador.findById(req.params.id);
    if (!colaborador) return res.status(404).json({ success: false, message: 'Colaborador não encontrado' });
    res.json({ success: true, data: colaborador });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

// POST /api/colaboradores
router.post('/', async (req, res) => {
  try {
    const colaborador = new Colaborador(req.body);
    await colaborador.save();
    res.status(201).json({ success: true, data: colaborador, message: 'Colaborador criado com sucesso' });
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ success: false, message: 'Já existe um colaborador com essa sigla' });
    }
    res.status(400).json({ success: false, message: err.message });
  }
});

// PUT /api/colaboradores/:id
router.put('/:id', async (req, res) => {
  try {
    const colaborador = await Colaborador.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!colaborador) return res.status(404).json({ success: false, message: 'Colaborador não encontrado' });
    res.json({ success: true, data: colaborador, message: 'Colaborador atualizado com sucesso' });
  } catch (err) {
    res.status(400).json({ success: false, message: err.message });
  }
});

// DELETE /api/colaboradores/:id
router.delete('/:id', async (req, res) => {
  try {
    const colaborador = await Colaborador.findByIdAndDelete(req.params.id);
    if (!colaborador) return res.status(404).json({ success: false, message: 'Colaborador não encontrado' });
    res.json({ success: true, message: 'Colaborador eliminado com sucesso' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
});

module.exports = router;
