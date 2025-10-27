import mongoose from 'mongoose';
import { directorSchema } from './Director.js';

const filmSchema = new mongoose.Schema(
  {
    id: { type: mongoose.Schema.Types.ObjectId },
    title: { type: String, require: true },
    releaseYear: { type: Number },
    director: directorSchema,
  },
  { versionKey: false }
);

const film = mongoose.model('film', filmSchema);

export default film;
