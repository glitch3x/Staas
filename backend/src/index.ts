import express from 'express';
import cors from 'cors';
import executeRouter from './routes/execute';
import skillsRouter from './routes/skills';
import authRouter from './routes/auth';
import keysRouter from './routes/keys';
import dashboardRouter from './routes/dashboard';
import { ensureSeeded } from './seedDefault';

const app = express();
const PORT = process.env.PORT || 8080;

app.use(cors());
app.use(express.json());

// Basic health check route
app.get('/health', (req, res) => {
  res.json({ status: 'ok', service: 'StaaS Backend API' });
});

// Auth routes
app.use('/api/auth', authRouter);

// API Keys management
app.use('/api/keys', keysRouter);

// Dashboard & Billing telemetry
app.use('/api', dashboardRouter);

// Skills Registry API (Creator Studio)
app.use('/api/skills', skillsRouter);

// Sandbox Execution Engine Integration
app.use('/api/execute', executeRouter);

app.listen(PORT, async () => {
  await ensureSeeded();
  console.log(`🚀 Server ready at: http://localhost:${PORT}`);
});
