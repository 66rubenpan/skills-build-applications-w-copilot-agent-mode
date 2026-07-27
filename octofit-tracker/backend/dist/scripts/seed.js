"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const mongoose_1 = __importDefault(require("mongoose"));
const user_1 = require("../models/user");
const team_1 = require("../models/team");
const activity_1 = require("../models/activity");
const leaderboard_1 = require("../models/leaderboard");
const workout_1 = require("../models/workout");
const connectionString = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
/**
 * Seed the octofit_db database with test data.
 */
async function seedDatabase() {
    try {
        await mongoose_1.default.connect(connectionString);
        console.log('Seed the octofit_db database with test data');
        await Promise.all([
            user_1.User.deleteMany({}),
            team_1.Team.deleteMany({}),
            activity_1.Activity.deleteMany({}),
            leaderboard_1.LeaderboardEntry.deleteMany({}),
            workout_1.Workout.deleteMany({}),
        ]);
        const users = await user_1.User.insertMany([
            { name: 'Ava Chen', email: 'ava@example.com', role: 'runner', fitnessLevel: 'intermediate' },
            { name: 'Noah Patel', email: 'noah@example.com', role: 'cyclist', fitnessLevel: 'advanced' },
            { name: 'Mina Ortiz', email: 'mina@example.com', role: 'triathlete', fitnessLevel: 'advanced' },
        ]);
        const teams = await team_1.Team.insertMany([
            { name: 'Speedsters', sport: 'running', location: 'Seattle' },
            { name: 'Trail Blazers', sport: 'cycling', location: 'Portland' },
        ]);
        const activities = await activity_1.Activity.insertMany([
            { type: 'run', durationMinutes: 35, distanceKm: 5.2, date: new Date('2026-07-20') },
            { type: 'cycle', durationMinutes: 45, distanceKm: 18, date: new Date('2026-07-22') },
            { type: 'swim', durationMinutes: 30, distanceKm: 1.8, date: new Date('2026-07-24') },
        ]);
        const leaderboardEntries = await leaderboard_1.LeaderboardEntry.insertMany([
            { name: users[0].name, points: 1280, streak: 6 },
            { name: users[1].name, points: 1210, streak: 4 },
            { name: users[2].name, points: 1180, streak: 5 },
        ]);
        const workouts = await workout_1.Workout.insertMany([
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
        await mongoose_1.default.disconnect();
    }
    catch (error) {
        console.error('Error seeding database:', error);
        process.exit(1);
    }
}
seedDatabase();
