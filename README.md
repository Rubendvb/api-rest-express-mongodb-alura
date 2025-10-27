# API REST com Express e MongoDB

Uma API REST desenvolvida em Node.js usando Express e MongoDB para gerenciar filmes e diretores.

## 📋 Sobre o Projeto

Esta API permite o gerenciamento completo de filmes e diretores, oferecendo operações CRUD (Create, Read, Update, Delete) para ambas as entidades. O projeto utiliza MongoDB como banco de dados e Mongoose como ODM (Object Document Mapper).

## 🚀 Tecnologias Utilizadas

- **Node.js** - Runtime JavaScript
- **Express.js** - Framework web para Node.js
- **MongoDB** - Banco de dados NoSQL
- **Mongoose** - ODM para MongoDB
- **ES Modules** - Sistema de módulos moderno do JavaScript

## 📁 Estrutura do Projeto

```
├── src/
│   ├── app.js                 # Configuração principal da aplicação
│   ├── config/
│   │   └── dbConnect.js       # Configuração de conexão com MongoDB
│   ├── controllers/
│   │   ├── filmController.js  # Controladores para filmes
│   │   └── directorController.js # Controladores para diretores
│   ├── models/
│   │   ├── Film.js           # Modelo de dados para filmes
│   │   └── Director.js       # Modelo de dados para diretores
│   └── routes/
│       ├── index.js          # Configuração principal das rotas
│       ├── filmsRoutes.js    # Rotas para filmes
│       └── directorsRoutes.js # Rotas para diretores
├── server.js                 # Arquivo principal do servidor
├── package.json              # Dependências e scripts do projeto
└── README.md                 # Documentação do projeto
```

## 🛠️ Instalação e Configuração

### Pré-requisitos

- Node.js (versão 14 ou superior)
- MongoDB (local ou MongoDB Atlas)
- npm ou yarn

### Passos para instalação

1. **Clone o repositório**

   ```bash
   git clone git@github.com:Rubendvb/api-rest-express-mongodb-alura.git
   cd api-rest-express-mongodb-alura
   ```

2. **Instale as dependências**

   ```bash
   npm install
   ```

3. **Configure as variáveis de ambiente**

   Crie um arquivo `.env` na raiz do projeto com a seguinte configuração:

   ```env
   DB_CONNECTION=mongodb://localhost:27017/nome-do-banco
   ```

   Para MongoDB Atlas, use:

   ```env
   DB_CONNECTION=mongodb+srv://usuario:senha@cluster.mongodb.net/nome-do-banco
   ```

4. **Execute o projeto**

   ```bash
   npm run dev
   ```

   O servidor estará rodando em `http://localhost:3000`

## 📚 Endpoints da API

### 🎬 Filmes

| Método | Endpoint                   | Descrição              |
| ------ | -------------------------- | ---------------------- |
| GET    | `/films`                   | Lista todos os filmes  |
| GET    | `/films/:id`               | Busca filme por ID     |
| GET    | `/films/search?title=nome` | Busca filme por título |
| POST   | `/films`                   | Cria um novo filme     |
| PUT    | `/films/:id`               | Atualiza um filme      |
| DELETE | `/films/:id`               | Remove um filme        |

### 👨‍💼 Diretores

| Método | Endpoint         | Descrição                |
| ------ | ---------------- | ------------------------ |
| GET    | `/directors`     | Lista todos os diretores |
| GET    | `/directors/:id` | Busca diretor por ID     |
| POST   | `/directors`     | Cria um novo diretor     |
| PUT    | `/directors/:id` | Atualiza um diretor      |
| DELETE | `/directors/:id` | Remove um diretor        |

## 📝 Modelos de Dados

### Filme

```json
{
  "title": "string (obrigatório)",
  "releaseYear": "number",
  "director": {
    "name": "string (obrigatório)",
    "nationality": "string"
  }
}
```

### Diretor

```json
{
  "name": "string (obrigatório)",
  "nationality": "string"
}
```

## 🔧 Exemplos de Uso

### Criar um diretor

```bash
curl -X POST http://localhost:3000/directors \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Christopher Nolan",
    "nationality": "Britânico"
  }'
```

### Criar um filme

```bash
curl -X POST http://localhost:3000/films \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Inception",
    "releaseYear": 2010,
    "director": "ID_DO_DIRETOR"
  }'
```

### Listar todos os filmes

```bash
curl http://localhost:3000/films
```

### Buscar filme por título

```bash
curl "http://localhost:3000/films/search?title=Inception"
```

## 🎯 Funcionalidades

- ✅ CRUD completo para filmes e diretores
- ✅ Busca de filmes por título
- ✅ Relacionamento entre filmes e diretores
- ✅ Validação de dados obrigatórios
- ✅ Tratamento de erros
- ✅ Conexão com MongoDB
- ✅ Arquitetura MVC

## 🚀 Scripts Disponíveis

- `npm run dev` - Executa o servidor em modo desenvolvimento com watch
- `npm test` - Executa os testes (ainda não implementado)

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👨‍💻 Autor

**Rubén Vásquez**

---

## 🤝 Contribuição

Contribuições são sempre bem-vindas! Para contribuir:

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📞 Suporte

Se você encontrar algum problema ou tiver dúvidas, sinta-se à vontade para abrir uma issue no repositório.
