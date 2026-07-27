import mongoose from 'mongoose';
import { User } from '../models/user';
import { Team } from '../models/team';
import { Activity } from '../models/activity';
import { LeaderboardEntry } from '../models/leaderboard';
import { Workout } from '../models/workout';

const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';

/**
 * Seed the octofit_db database with test data.
 */
async function seedDatabase() {
  try {
    await mongoose.connect(connectionString);

    console.log('Seed the octofit_db database with test data');

    await Promise.all([
      User.deleteMany({}),
      Team.deleteMany({}),
      Activity.deleteMany({}),
      LeaderboardEntry.deleteMany({}),
      Workout.deleteMany({}),
    ]);

    const users = await User.insertMany([
      { name: 'Ava Chen', email: 'ava@example.com', role: 'runner', fitnessLevel: 'intermediate' },
      { name: 'Noah Patel', email: 'noah@example.com', role: 'cyclist', fitnessLevel: 'advanced' },
      { name: 'Mina Ortiz', email: 'mina@example.com', role: 'triathlete', fitnessLevel: 'advanced' },
    ]);

    const teams = await Team.insertMany([
      { name: 'Speedsters', sport: 'running', location: 'Seattle' },
      { name: 'Trail Blazers', sport: 'cycling', location: 'Portland' },
    ]);

    const activities = await Activity.insertMany([
      { type: 'run', durationMinutes: 35, distanceKm: 5.2, date: new Date('2026-07-20') },
      { type: 'cycle', durationMinutes: 45, distanceKm: 18, date: new Date('2026-07-22') },
      { type: 'swim', durationMinutes: 30, distanceKm: 1.8, date: new Date('2026-07-24') },
    ]);

    const leaderboardEntries = await LeaderboardEntry.insertMany([
      { name: users[0].name, points: 1280, streak: 6 },
      { name: users[1].name, points: 1210, streak: 4 },
      { name: users[2].name, points: 1180, streak: 5 },
    ]);

    const workouts = await Workout.insertMany([
      { title: 'Cardio Blast', difficulty: 'moderate', focus: 'endurance' },
      { title: 'Core Strength', difficulty: 'advanced', focus: 'core' },
      { title: 'HIIT Intervals', difficulty: 'hard', focus: 'power' },
    ]);

    console.log('Inserted users:', users.length);
    console.log('Inserted teams:', teams.length);
    console.log('Inserted activities:', activities.length);
    console.log('Inserted leaderboard entries:', leaderboardEntries.length);
    console.log('Inserted workouts:', workouts.length);

    console.log('Database seeding complete');
    await mongoose.disconnect();
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
