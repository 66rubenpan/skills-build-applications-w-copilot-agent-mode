import express, { Response } from 'express';
import mongoose, { Model } from 'mongoose';
import { User } from './models/user';
import { Team } from './models/team';
import { Activity } from './models/activity';
import { LeaderboardEntry } from './models/leaderboard';
import { Workout } from './models/workout';

const app = express();
const port = process.env.PORT || 8000;
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
const codespaceName = process.env.CODESPACE_NAME;

const apiBaseUrl = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev`
  : 'http://localhost:8000';

app.use(express.json());

function buildResourceResponse<T>(data: T) {
  return {
    success: true,
    apiUrl: apiBaseUrl,
    data,
  };
}

async function sendCollection(res: Response, model: Model<any>) {
  const data = await model.find({}).lean();
  res.json(buildResourceResponse(data));
}

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'octofit-backend', apiUrl: apiBaseUrl });
});

app.get(['/api/users', '/api/users/'], async (_req, res) => {
  await sendCollection(res, User);
});

app.get(['/api/teams', '/api/teams/'], async (_req, res) => {
  await sendCollection(res, Team);
});

app.get(['/api/activities', '/api/activities/'], async (_req, res) => {
  await sendCollection(res, Activity);
});

app.get(['/api/leaderboard', '/api/leaderboard/'], async (_req, res) => {
  await sendCollection(res, LeaderboardEntry);
});

app.get(['/api/workouts', '/api/workouts/'], async (_req, res) => {
  await sendCollection(res, Workout);
});

async function startServer() {
  try {
    await mongoose.connect(mongoUri);
    console.log('Connected to MongoDB');
  } catch (error) {
    console.warn('MongoDB connection unavailable, continuing without database:', error);
  }

  app.listen(port, () => {
    console.log(`Backend listening on port ${port}`);
  });
}

startServer();
