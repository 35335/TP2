const mongoose = require('mongoose');

const colaboradorSchema = new mongoose.Schema({
  primeiroNome: {
    type: String,
    required: [true, 'O primeiro nome é obrigatório'],
    trim: true
  },
  ultimoNome: {
    type: String,
    required: [true, 'O último nome é obrigatório'],
    trim: true
  },
  sigla: {
    type: String,
    required: [true, 'A sigla é obrigatória'],
    trim: true,
    uppercase: true,
    unique: true,
    maxlength: [5, 'A sigla não pode ter mais de 5 caracteres']
  }
}, {
  timestamps: true
});

// Virtual: nome completo
colaboradorSchema.virtual('nomeCompleto').get(function() {
  return `${this.primeiroNome} ${this.ultimoNome}`;
});

colaboradorSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Colaborador', colaboradorSchema);
