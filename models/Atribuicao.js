const mongoose = require('mongoose');

const atribuicaoSchema = new mongoose.Schema({
  tarefa: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Tarefa',
    required: [true, 'A tarefa é obrigatória']
  },
  colaborador: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Colaborador',
    required: [true, 'O colaborador é obrigatório']
  }
}, {
  timestamps: true
});

// Garantir que a mesma tarefa não é atribuída ao mesmo colaborador duas vezes
atribuicaoSchema.index({ tarefa: 1, colaborador: 1 }, { unique: true });

module.exports = mongoose.model('Atribuicao', atribuicaoSchema);
