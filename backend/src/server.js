import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { connectDB } from './config/db.js';
import { seedDatabase } from './db/seedDatabase.js';
import authRoutes from './routes/authRoutes.js';
import studentRoutes from './routes/studentRoutes.js';
import eligibilityRoutes from './routes/eligibilityRoutes.js';
import enrollmentRoutes from './routes/enrollmentRoutes.js';
import progressRoutes from './routes/progressRoutes.js';
import investigationRoutes from '../../Investigation/backend/routes/investigationRoutes.js';
import ctfRoutes from '../../CtfArena/backend/routes/ctfRoutes.js';
import securityToolsRoutes from '../../SecurityTools/backend/routes/securityToolsRoutes.js';
import projectsRoutes from '../../Projects/backend/routes/projectsRoutes.js';
import achievementsRoutes from '../../Achievements/backend/routes/achievementsRoutes.js';
import leaderboardRoutes from '../../Leaderboard/backend/routes/leaderboardRoutes.js';
import careerKitRoutes from '../../CareerKit/backend/routes/careerKitRoutes.js';
import certificateRoutes from './routes/certificateRoutes.js';

dotenv.config({ path: new URL('../.env', import.meta.url) });

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({ ok: true, service: 'carrer-pluse-backend', database: 'mongodb' });
});

app.use('/api/auth', authRoutes);
app.use('/api/student', studentRoutes);
app.use('/api/eligibility', eligibilityRoutes);
app.use('/api/enrollment', enrollmentRoutes);
app.use('/api/progress', progressRoutes);
app.use('/api/investigations', investigationRoutes);
app.use('/api/ctf', ctfRoutes);
app.use('/api/tools', securityToolsRoutes);
app.use('/api/projects', projectsRoutes);
app.use('/api/achievements', achievementsRoutes);
app.use('/api/leaderboard', leaderboardRoutes);
app.use('/api/career-kit', careerKitRoutes);
app.use('/api/certificates', certificateRoutes);

connectDB()
  .then(() => seedDatabase())
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Backend listening on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Startup failed:', err);
    process.exit(1);
  });
