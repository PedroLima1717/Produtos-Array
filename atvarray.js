const express = require('express');
const app = express();

app.use(express.json());

// Simulação de um banco de dados (em memória) de produtos
let Produtos = [
[
  { "nome": "Monitor 24 Polegadas", "preco": 899.00, "estoque": 10, "categoria": "Eletrônicos", "local": "Prateleira A1" },
  { "nome": "Mouse Gamer RGB", "preco": 145.50, "estoque": 45, "categoria": "Periféricos", "local": "Prateleira A2" },
  { "nome": "Cadeira Ergonômica", "preco": 1200.00, "estoque": 5, "categoria": "Móveis", "local": "Depósito Norte" },
  { "nome": "Teclado Mecânico", "preco": 320.00, "estoque": 20, "categoria": "Periféricos", "local": "Prateleira A2" },
  { "nome": "Cabo HDMI 2m", "preco": 45.90, "estoque": 100, "categoria": "Acessórios", "local": "Gaveta B3" },
  { "nome": "Webcam Full HD", "preco": 210.00, "estoque": 12, "categoria": "Eletrônicos", "local": "Prateleira A1" },
  { "nome": "Fone de Ouvido Bluetooth", "preco": 189.90, "estoque": 30, "categoria": "Áudio", "local": "Prateleira C1" },
  { "nome": "Mesa de Escritório", "preco": 450.00, "estoque": 8, "categoria": "Móveis", "local": "Depósito Norte" },
  { "nome": "Suporte para Monitor", "preco": 89.00, "estoque": 15, "categoria": "Acessórios", "local": "Gaveta B1" },
  { "nome": "Microfone Condensador", "preco": 380.00, "estoque": 7, "categoria": "Áudio", "local": "Prateleira C1" }
]
 ];

 // Rota GET para buscar todos os produtos
app.get('/produtos', (req, res) => {
    res.json(Produtos);  // Retorna os produtos em formato JSON
 });

 // Rota GET para buscar um determinando produto por ID
app.get('/produtos/:id', (req, res) => {
// const { id } = req.params; // Extrai o índice da URL
const Produto = Produtos.find(u => u.id === parseInt(req.params.id));// Busca o produto pelo ID
if (!Produto) return res.status(404).send('produto não encontrado');  // Retorna 404 se o produto não existir
     res.json(Produto);  // Retorna o produto encontrado em formato JSON
 });  

 // Rota POST para criar um novo usuário
app.post('/produtos', (req, res) => {
const newProduto = { id: Produtos.length + 1, name: req.body.name };  // Cria um novo produto
 Produtos.push(newProduto);  // Adiciona o novo produto à lista
 res.status(201).json(newProduto);  // Retorna o novo produto com o status 201 (Criado)

});