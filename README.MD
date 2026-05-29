# 🏎️ Formula 1 API - Fastify

Uma Minimal API simples desenvolvida com **Node.js**, **TypeScript** e o framework **Fastify**, simulando informações de equipes e pilotos da Fórmula 1.

O projeto possui endpoints para listar equipes, pilotos e buscar pilotos por ID, retornando os dados em formato JSON.

---

# 🚀 Tecnologias utilizadas

* Node.js
* TypeScript
* Fastify
* @fastify/cors

---

# 📁 Estrutura da API

A API possui:

* Listagem de equipes de Fórmula 1
* Listagem de pilotos
* Busca de piloto por ID
* Suporte a CORS
* Respostas em JSON

---

# 📌 Endpoints

## 🔹 Listar equipes

```http
GET /teams
```

### Exemplo de resposta

```json
{
  "teams": [
    {
      "id": 1,
      "name": "Ferrari",
      "location": "Itália"
    }
  ]
}
```

---

## 🔹 Listar pilotos

```http
GET /drivers
```

### Exemplo de resposta

```json
{
  "drivers": [
    {
      "id": 1,
      "name": "Charles Leclerc",
      "team": "Ferrari"
    }
  ]
}
```

---

## 🔹 Buscar piloto por ID

```http
GET /drivers/:id
```

### Exemplo

```http
GET /drivers/1
```

### Resposta

```json
{
  "driver": {
    "id": 1,
    "name": "Charles Leclerc",
    "team": "Ferrari"
  }
}
```

### Caso o piloto não exista

```json
{
  "message": "Piloto não encontrado"
}
```

---

# ▶️ Como executar o projeto

Clone o repositório:

```bash
git clone https://github.com/jacksonmedeirosdev/minimal-api-node-ts.git
```

Entre na pasta do projeto:

```bash
cd minimal-api-node-ts
```

Instale as dependências:

```bash
npm install
```

Execute o projeto:

```bash
npm run dev
```

O servidor será iniciado em:

```bash
http://localhost:3333
```

---

# 📚 Objetivo do projeto

Este projeto foi criado com o objetivo de praticar:

* Criação de APIs REST
* Estruturação de rotas
* TypeScript no backend
* Utilização do Fastify
* Retorno de dados em JSON
* Manipulação de parâmetros na URL



---

# 🔥 Próximos passos

* Separar as rotas em arquivos específicos
* Organizar o projeto em camadas:

  * Controllers
  * Services
  * Repositories
* Implementar banco de dados
* Adicionar validações
* Criar tratamento global de erros
* Utilizar variáveis de ambiente
* Implementar testes automatizados
* Adicionar documentação com Swagger

---

# 📈 Evolução do projeto

A proposta inicial deste projeto foi desenvolver uma Minimal API simples para praticar os fundamentos do Fastify e TypeScript.

Nas próximas versões, a aplicação será evoluída seguindo padrões mais utilizados no mercado, com foco em:

* Escalabilidade
* Organização de código
* Boas práticas de arquitetura
* Manutenibilidade
* Separação de responsabilidades
---

# 👨‍💻 Autor

Desenvolvido por Jackson Medeiros.
