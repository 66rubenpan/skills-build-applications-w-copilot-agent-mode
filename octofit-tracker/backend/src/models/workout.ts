import mongoose, { Schema, Document } from 'mongoose';

export interface IWorkout extends Document {
  title: string;
  difficulty: string;
  focus: string;
}

const workoutSchema = new Schema<IWorkout>({
  title: { type: String, required: true, unique: true },
  difficulty: { type: String, required: true },
  focus: { type: String, required: true },
});

export const Workout = mongoose.model<IWorkout>('Workout', workoutSchema);
