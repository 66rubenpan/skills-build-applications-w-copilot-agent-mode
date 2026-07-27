"use strict";
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const express_1 = __importDefault(require("express"));
const mongoose_1 = __importDefault(require("mongoose"));
const user_1 = require("./models/user");
const team_1 = require("./models/team");
const activity_1 = require("./models/activity");
const leaderboard_1 = require("./models/leaderboard");
const workout_1 = require("./models/workout");
const app = (0, express_1.default)();
const port = process.env.PORT || 8000;
const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/octofit_db';
const codespaceName = process.env.CODESPACE_NAME;
const apiBaseUrl = codespaceName
    ? `https://${codespaceName}-8000.app.github.dev`
    : 'http://localhost:8000';
app.use(express_1.default.json());
function buildResourceResponse(data) {
    return {
        success: true,
        apiUrl: apiBaseUrl,
        data,
    };
}
async function sendCollection(res, model) {
    const data = await model.find({}).lean();
    res.json(buildResourceResponse(data));
}
app.get('/api/health', (_req, res) => {
    res.json({ status: 'ok', service: 'octofit-backend', apiUrl: apiBaseUrl });
});
app.get(['/api/users', '/api/users/'], async (_req, res) => {
    await sendCollection(res, user_1.User);
});
app.get(['/api/teams', '/api/teams/'], async (_req, res) => {
    await sendCollection(res, team_1.Team);
});
app.get(['/api/activities', '/api/activities/'], async (_req, res) => {
    await sendCollection(res, activity_1.Activity);
});
app.get(['/api/leaderboard', '/api/leaderboard/'], async (_req, res) => {
    await sendCollection(res, leaderboard_1.LeaderboardEntry);
});
app.get(['/api/workouts', '/api/workouts/'], async (_req, res) => {
    await sendCollection(res, workout_1.Workout);
});
async function startServer() {
    try {
        await mongoose_1.default.connect(mongoUri);
        console.log('Connected to MongoDB');
    }
    catch (error) {
        console.warn('MongoDB connection unavailable, continuing without database:', error);
    }
    app.listen(port, () => {
        console.log(`Backend listening on port ${port}`);
    });
}
startServer();
