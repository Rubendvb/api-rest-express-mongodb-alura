import { director } from '../models/Director.js';

class DirectorController {
  static async listDirectors(req, res) {
    try {
      const listDirectors = await director.find({});

      res.status(200).json(listDirectors);
    } catch (error) {
      res.status(500).json({ message: `${error.message} - request failure` });
    }
  }

  static async listDirectorById(req, res) {
    try {
      const id = req.params.id;
      const directorFound = await director.findById(id);

      res.status(200).json(directorFound);
    } catch (error) {
      res
        .status(500)
        .json({ message: `${error.message} - director request failed` });
    }
  }

  static async registerDirector(req, res) {
    try {
      const newDirector = await director.create(req.body);

      res
        .status(201)
        .json({ message: 'director added!', director: newDirector });
    } catch (error) {
      res
        .status(500)
        .json({ message: `${error.message} - failed to register director` });
    }
  }

  static async updateDirector(req, res) {
    try {
      const id = req.params.id;
      await director.findByIdAndUpdate(id, req.body);

      res.status(200).json({ message: 'director director' });
    } catch (error) {
      res.status(500).json({ message: `${error.message} - update failure` });
    }
  }

  static async deleteDirector(req, res) {
    try {
      const id = req.params.id;
      await director.findByIdAndDelete(id);

      res.status(200).json({ message: 'deleted director' });
    } catch (error) {
      res
        .status(500)
        .json({ message: `${error.message} - deleted director failure` });
    }
  }
}

export default DirectorController;
