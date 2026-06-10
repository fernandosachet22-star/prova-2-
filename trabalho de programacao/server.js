const express = require('express');
const cors = require('cors'); 
const routes = require('./routes/index'); 
require('./models/index'); 

const app = express();

app.use(cors()); 
app.use(express.json()); 


app.use(routes); 


app.use((err, req, res, next) => {
  console.error("--- ERRO CAPTURADO PELO EXPRESS ---");
  console.error(err);
  res.status(500).json({ error: 'Erro no servidor', details: err.message });
});

const PORT = 3000;

app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
});