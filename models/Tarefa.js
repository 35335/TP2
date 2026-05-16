const mongoose = require('mongoose');

const tarefaSchema = new mongoose.Schema({
  titulo: {
    type: String,
    required: [true, 'O título da tarefa é obrigatório'],
    trim: true
  },
  estado: {
    type: String,
    enum: ['Em curso', 'Concluido', 'Pendente'],
    default: 'Pendente'
  },
  dataConlusao: {
    type: Date,
    default: null
  },
  previsao: {
    type: Date,
    required: [true, 'A data de previsão é obrigatória']
  },
  status: {
    type: String,
    enum: ['Atrasado', 'No prazo', 'Com atraso'],
    default: 'No prazo'
  }
}, {
  timestamps: true
});

// Middleware: calcular status automaticamente antes de guardar
tarefaSchema.pre('save', function(next) {
  const agora = new Date();
  
  if (this.estado === 'Concluido') {
    if (this.dataConlusao && this.dataConlusao <= this.previsao) {
      this.status = 'No prazo';
    } else {
      this.status = 'Com atraso';
    }
  } else {
    // Em curso ou Pendente
    if (agora > this.previsao) {
      this.status = 'Atrasado';
    } else {
      this.status = 'No prazo';
    }
  }

  next();
});

// Mesmo middleware para findOneAndUpdate
tarefaSchema.pre('findOneAndUpdate', function(next) {
  const update = this.getUpdate();
  const agora = new Date();

  if (update.estado === 'Concluido') {
    const dataConclusao = update.dataConlusao ? new Date(update.dataConlusao) : agora;
    const previsao = update.previsao ? new Date(update.previsao) : null;

    if (previsao && dataConclusao <= previsao) {
      update.status = 'No prazo';
    } else {
      update.status = 'Com atraso';
    }

    if (!update.dataConlusao) {
      update.dataConlusao = agora;
    }
  } else if (update.previsao) {
    const previsao = new Date(update.previsao);
    update.status = agora > previsao ? 'Atrasado' : 'No prazo';
  }

  next();
});

module.exports = mongoose.model('Tarefa', tarefaSchema);
