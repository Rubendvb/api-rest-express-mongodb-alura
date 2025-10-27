import express from 'express';
import connectDatabase from './config/dbConnect.js';
import routes from './routes/index.js';

const connect = await connectDatabase();

connect.on('error', (error) => {
  console.error('connection error', error);
});

connect.once('open', () => {
  console.log('Connection with database');
});

const app = express();
routes(app);

// const films = [
//   {
//     id: 1,
//     "title": 'Cidade de Deus',
//     "director": 'Fernando Meirelles',
//     "releaseYear": 2002,
//   },
//   {
//     id: 2,
//     "title": 'Parasita',
//     "director": 'Bong Joon-ho',
//     "releaseYear": 2019,
//   },
//   {
//     id: 3,
//     "title": 'O Poderoso Chefão',
//     "director": 'Francis Ford Coppola',
//     "releaseYear": 1972,
//   },
//   {
//     id: 4,
//     "title": 'Matrix',
//     "director": 'Lana Wachowski, Lilly Wachowski',
//     "releaseYear": 1999,
//   },
//   {
//     id: 5,
//     "title": 'A Viagem de Chihiro',
//     "director": 'Hayao Miyazaki',
//     "releaseYear": 2001,
//   },
//   {
//     id: 6,
//     "title": 'Clube da Luta',
//     "director": 'David Fincher',
//     "releaseYear": 1999, // Mesmo ano de "Matrix"
//   },
//   {
//     id: 7,
//     "title": 'O Senhor dos Anéis: A Sociedade do Anel',
//     "director": 'Peter Jackson',
//     "releaseYear": 2001, // Mesmo ano de "A Viagem de Chihiro"
//   },
//   {
//     id: 8,
//     "title": 'O Cavaleiro das Trevas',
//     "director": 'Christopher Nolan',
//     "releaseYear": 2008,
//   },
//   {
//     id: 9,
//     "title": 'Pulp Fiction: Tempo de Violência',
//     "director": 'Quentin Tarantino',
//     "releaseYear": 1994,
//   },
//   {
//     id: 10,
//     "title": 'Coringa',
//     "director": 'Todd Phillips',
//     "releaseYear": 2019, // Mesmo ano de "Parasita"
//   },
// ];

app.delete('/films/:id', (req, res) => {
  const index = filmSearch(req.params.id);

  films.splice(index, 1);

  res.status(200).send('deleted film');
});

export default app;
