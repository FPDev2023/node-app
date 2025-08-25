// index.js

const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

// Middleware para processar JSON no corpo das requisições
app.use(express.json());

// Rota GET de exemplo
app.get('/', (req, res) => {
  res.send('Olá! Seu projeto Node.js está funcionando!');
});

// Rota POST de exemplo para receber dados
app.post('/api/data', (req, res) => {
  const { nome, idade } = req.body;
  if (!nome) {
    return res.status(400).json({ error: 'O campo "nome" é obrigatório.' });
  }
  res.json({
    message: `Dados recebidos com sucesso! Olá, ${nome}. Você tem ${idade} anos.`,
    data: req.body,
  });
});

// Iniciar o servidor
app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
});