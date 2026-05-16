const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');
require('dotenv').config();
 
const app = express();
 
// Middleware
app.use(cors());
app.use(express.json());
 
// Serve static frontend files from the "frontend" folder
app.use(express.static(path.join(__dirname, 'frontend')));
 
// MongoDB Connection
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/taskmanager';
 
mongoose.connect(MONGO_URI)
  .then(() => console.log('✅ MongoDB conectado com sucesso'))
  .catch(err => console.error('❌ Erro ao conectar MongoDB:', err));
 
// Routes
app.use('/api/tarefas', require('./routes/tarefas'));
app.use('/api/colaboradores', require('./routes/colaboradores'));
app.use('/api/atribuicoes', require('./routes/atribuicoes'));
 
// Root redirect → frontend
app.get('/', (req, res) => {
  res.redirect('/tarefas.html');
});
 
// Health check
app.get('/api', (req, res) => {
  res.json({ message: 'Task Manager API a funcionar ✅', version: '1.0.0' });
});
 
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Servidor a correr na porta ${PORT}`);
  console.log(`🌐 Frontend disponível em: http://localhost:${PORT}`);
});
 
module.exports = app;
 