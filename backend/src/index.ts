import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

import { getMealRecommendations, getEmergencyRecommendation } from './services/ai';
import { generateWeeklyReport } from './services/pdf';
import { getNearbyHealthyOptions } from './services/maps';

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: 'ok', message: 'NutriMind AI backend is running.' });
});

app.post('/api/recommendations', async (req, res) => {
  try {
    const { userProfile, context } = req.body;
    const recommendations = await getMealRecommendations(userProfile, context);
    res.status(200).json(recommendations);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/emergency', async (req, res) => {
  try {
    const { time, lastMeal, goals } = req.body;
    const recommendation = await getEmergencyRecommendation(time, lastMeal, goals);
    res.status(200).json(recommendation);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/reports/weekly', async (req, res) => {
  try {
    const { userProfile, reportData } = req.body;
    const downloadUrl = await generateWeeklyReport(userProfile, reportData);
    res.status(200).json({ success: true, downloadUrl });
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/api/nearby', async (req, res) => {
  try {
    const { lat, lng, radius } = req.query;
    if (!lat || !lng) throw new Error("Latitude and Longitude are required.");
    const options = await getNearbyHealthyOptions(Number(lat), Number(lng), Number(radius) || 2000);
    res.status(200).json(options);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});

// Implementation of Firebase auth middleware will be added here.

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
