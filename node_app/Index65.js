const express = require("express");
const mysql = require("mysql2/promise");

const app = express();
const PORT = 3001;
app.use(express.json()); // For Express 4.16.0 and above 


// Configuração do MySQL (igual ao docker-compose)
const dbConfig = {
  host: "mysql",       // nome do serviço no docker-compose
  user: "appuser",
  password: "apppass",
  database: "appdb"
};

app.get("/", (req, res) => {
  //res.json({ message: "Node.js está rodando no Docker!" });
  const htmlString = `
    <!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <title>📖 API - Clientes</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      margin: 40px;
      background: #f9f9f9;
      color: #333;
    }
    h1 {
      color: #2c3e50;
    }
    code {
      background: #eee;
      padding: 2px 6px;
      border-radius: 4px;
      font-size: 14px;
    }
    pre {
      background: #2d2d2d;
      color: #f8f8f2;
      padding: 15px;
      border-radius: 6px;
      overflow-x: auto;
    }
    .endpoint {
      background: #ecf0f1;
      padding: 15px;
      border-left: 4px solid #3498db;
      margin: 20px 0;
      border-radius: 6px;
    }
    .field-table {
      width: 100%;
      border-collapse: collapse;
      margin-top: 10px;
    }
    .field-table th, .field-table td {
      border: 1px solid #ccc;
      padding: 8px 12px;
      text-align: left;
    }
    .field-table th {
      background: #eee;
    }
  </style>
</head>
<body>
  <h1>📖 API de Clientes</h1>
  <p>Essa API retorna informações sobre clientes cadastrados no sistema.</p>

  <div class="endpoint">
    <h2>🔹 Listar Clientes</h2>
    <p><strong>Endpoint:</strong> <code>GET http://localhost:3001/api/v1/cliente</code></p>
    <p><strong>Descrição:</strong> Retorna a lista de todos os clientes cadastrados.</p>
    <p><strong>Exemplo de Resposta:</strong></p>
    <pre>[
  {
    "id": 1,
    "nome": "João Silva",
    "email": "joao.silva@example.com",
    "telefone": "11999999999",
    "criado_em": "2025-09-01T23:16:33.000Z"
  },
  {
    "id": 2,
    "nome": "Maria Oliveira",
    "email": "maria.oliveira@example.com",
    "telefone": "21988888888",
    "criado_em": "2025-09-01T23:16:33.000Z"
  }
]</pre>

    <h3>📌 Campos retornados:</h3>
    <table class="field-table">
      <tr>
        <th>Campo</th>
        <th>Tipo</th>
        <th>Descrição</th>
      </tr>
      <tr>
        <td><code>id</code></td>
        <td>number</td>
        <td>Identificador único do cliente</td>
      </tr>
      <tr>
        <td><code>nome</code></td>
        <td>string</td>
        <td>Nome completo do cliente</td>
      </tr>
      <tr>
        <td><code>email</code></td>
        <td>string</td>
        <td>Email do cliente</td>
      </tr>
      <tr>
        <td><code>telefone</code></td>
        <td>string</td>
        <td>Telefone do cliente (DDD + número)</td>
      </tr>
      <tr>
        <td><code>criado_em</code></td>
        <td>datetime</td>
        <td>Data e hora de criação do registro</td>
      </tr>
    </table>
  </div>

  <p><em>Versão da API: v1</em></p>
</body>
</html>

  `;
  res.send(htmlString);
});

app.get("/api/v1/cliente", async (req, res) => {
  try {
    const connection = await mysql.createConnection(dbConfig);
    const [rows] = await connection.execute("SELECT * FROM clientes");
    await connection.end();
    res.json(rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.post("/api/v1/cliente", async (req, res) => {
  try {

       

    const { nome, email, telefone } = req.body;

    if (!nome || !email || !telefone) {
      return res.status(400).json({ error: "Campos obrigatórios: nome, email, telefone" });
    } 

    const connection = await mysql.createConnection(dbConfig);

    const [result] = await connection.execute(
      "INSERT INTO clientes (nome, email, telefone) VALUES (?, ?, ?)", 
      [nome, email, telefone]
    );

    await connection.end();

    res.status(201).json({
      message: "Cliente criado com sucesso!",
      clienteId: result.insertId,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});


app.listen(PORT, () => {
  console.log(`🚀 Servidor Node rodando na porta ${PORT}`);
});
