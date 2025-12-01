// server.js
const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");

const app = express();
const PORT = 3000; // você pode mudar se quiser

app.use(cors());
app.use(bodyParser.json());

// Simulação de banco de dados (pode ser substituído por MongoDB, MySQL etc)
let cadastros = [];

// Rota principal (teste)
app.get("/", (req, res) => {
  res.send("API do TechCursos está online");
});

// Rota para receber o formulário
app.post("/api/cadastrar", (req, res) => {
  const { nome, email, telefone } = req.body;

  if (!nome || !email) {
    return res.status(400).json({ erro: "Nome e email são obrigatórios!" });
  }

  const novoCadastro = { nome, email, telefone, data: new Date() };
  cadastros.push(novoCadastro);

  console.log("Novo cadastro recebido:", novoCadastro);
  res.status(200).json({ mensagem: "Cadastro realizado com sucesso!" });
});

// (Opcional) Rota para ver todos os cadastros
app.get("/api/cadastros", (req, res) => {
  res.json(cadastros);
});

app.listen(PORT, () => {
  console.log(` Servidor rodando em http://localhost:${PORT}`);
});
