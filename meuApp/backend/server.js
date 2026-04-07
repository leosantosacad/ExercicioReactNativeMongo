const express = require('express'); 
const mongoose = require('mongoose'); 
const cors = require('cors'); 
const Tarefa = require('./models/Tarefa'); 

const app = express(); 
app.use(cors()); 
app.use(express.json());
mongoose.connect( 
  'mongodb+srv://leonardosantossp_db_user:i7pz8mGJvK2JSNzt@cluster0.5sou3m7.mongodb.net/', 
) 
.then(() => console.log('MongoDB Atlas conectado')) 
.catch(err => console.log(err)); 

app.get('/', (req, res) => {
  res.send('API do App de Tarefas funcionando perfeitamente!');
});

// 3. Rotas CRUD para as tarefas
app.post('/tarefas', async (req, res) => { 
  const t = await Tarefa.create(req.body); 
  res.json(t); 
}); 

app.get('/tarefas', async (req, res) => { 
  const t = await Tarefa.find(); 
  res.json(t); 
}); 

app.put('/tarefas/:id', async (req, res) => { 
  const t = await Tarefa.findByIdAndUpdate(req.params.id, req.body, {new: true}); 
  res.json(t); 
}); 

app.delete('/tarefas/:id', async (req, res) => { 
  await Tarefa.findByIdAndDelete(req.params.id); 
  res.json({ok: true}); 
}); 

// 4. Inicialização do servidor
app.listen(3000, () => console.log('Servidor rodando na porta 3000'));