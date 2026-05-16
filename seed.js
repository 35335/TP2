const mongoose = require('mongoose');
const Tarefa = require('./models/Tarefa');
const Colaborador = require('./models/Colaborador');
const Atribuicao = require('./models/Atribuicao');
require('dotenv').config();

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/taskmanager';

async function seed() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log('✅ Conectado ao MongoDB');

    // Limpar dados existentes
    await Tarefa.deleteMany({});
    await Colaborador.deleteMany({});
    await Atribuicao.deleteMany({});
    console.log('🗑️ Dados anteriores apagados');

    // Criar colaboradores
    const colaboradores = await Colaborador.insertMany([
      { primeiroNome: 'Ana', ultimoNome: 'Martins', sigla: 'AM' },
      { primeiroNome: 'Carlos', ultimoNome: 'Rodrigues', sigla: 'CR7' },
      { primeiroNome: 'João', ultimoNome: 'Costa', sigla: 'JC' }
    ]);
    console.log('👥 Colaboradores criados:', colaboradores.length);

    // Criar tarefas
    const tarefas = await Tarefa.insertMany([
      {
        titulo: 'Fazer Back-up servidor',
        estado: 'Em curso',
        previsao: new Date('2025-04-25'),
        status: 'Atrasado'
      },
      {
        titulo: 'Instalação de um docker',
        estado: 'Concluido',
        dataConlusao: new Date('2025-04-24'),
        previsao: new Date('2025-04-25'),
        status: 'No prazo'
      },
      {
        titulo: 'Instalação de load balancer',
        estado: 'Concluido',
        dataConlusao: new Date('2025-04-24'),
        previsao: new Date('2025-04-10'),
        status: 'Com atraso'
      }
    ]);
    console.log('📋 Tarefas criadas:', tarefas.length);

    // Criar atribuições
    await Atribuicao.insertMany([
      { tarefa: tarefas[0]._id, colaborador: colaboradores[0]._id },
      { tarefa: tarefas[1]._id, colaborador: colaboradores[1]._id },
      { tarefa: tarefas[2]._id, colaborador: colaboradores[2]._id }
    ]);
    console.log('🔗 Atribuições criadas: 3');

    console.log('\n✅ Base de dados populada com sucesso!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Erro no seed:', err);
    process.exit(1);
  }
}

seed();
