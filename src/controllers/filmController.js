import film from '../models/Film.js';
import { director } from '../models/Director.js';

class FilmController {
  static async listFilms(req, res) {
    try {
      const listFilms = await film.find({});

      res.status(200).json(listFilms);
    } catch (error) {
      res.status(500).json({ message: `${error.message} - request failure` });
    }
  }

  static async listFilmById(req, res) {
    try {
      const id = req.params.id;
      const filmFound = await film.findById(id);

      res.status(200).json(filmFound);
    } catch (error) {
      res
        .status(500)
        .json({ message: `${error.message} - film request failed` });
    }
  }

  static async registerFilm(req, res) {
    const newFilm = req.body;

    try {
      const directorFound = await director.findById(newFilm.director);
      const filmComplete = { ...newFilm, director: { ...directorFound._doc } };
      const filmCreated = await film.create(filmComplete);

      res.status(201).json({ message: 'film added!', film: filmCreated });
    } catch (error) {
      res
        .status(500)
        .json({ message: `${error.message} - failed to register film` });
    }
  }

  static async updateFilm(req, res) {
    try {
      const id = req.params.id;
      await film.findByIdAndUpdate(id, req.body);

      res.status(200).json({ message: 'updated film' });
    } catch (error) {
      res.status(500).json({ message: `${error.message} - update failure` });
    }
  }

  static async deleteFilm(req, res) {
    try {
      const id = req.params.id;
      await film.findByIdAndDelete(id);

      res.status(200).json({ message: 'deleted film' });
    } catch (error) {
      res
        .status(500)
        .json({ message: `${error.message} - deleted film failure` });
    }
  }

  static async listFilmByTitle(req, res) {
    const title = req.query.title;

    try {
      const filmByTitle = await film.find({ title: title });

      res.status(200).json(filmByTitle);
    } catch (error) {
      res.status(500).json({ message: `${error.message} - search failure` });
    }
  }
}

export default FilmController;
