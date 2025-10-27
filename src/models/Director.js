import mongoose from 'mongoose';

const directorSchema = new mongoose.Schema(
  {
    id: { type: mongoose.Schema.Types.ObjectId },
    name: { type: String, require: true },
    nationality: { type: String },
  },
  { versionKey: false }
);

const director = mongoose.model('directors', directorSchema);

export { director, directorSchema };
