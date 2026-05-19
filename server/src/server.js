import dotenv from 'dotenv';
import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import path from 'path';
import { fileURLToPath } from 'url';
import { connectDB } from './config/db.js';
import { connectSheets } from './config/sheets.js';
import { setRepositoryMode } from './repository/caseRepository.js';
import caseRoutes from './routes/caseRoutes.js';
import dashboardRoutes from './routes/dashboardRoutes.js';
import templateRoutes from './routes/templateRoutes.js';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const port = process.env.PORT || 5000;
const clientOrigin = process.env.CLIENT_ORIGIN || 'http://localhost:5173';

app.use(cors({ origin: clientOrigin }));
app.use(express.json());
app.use(morgan('dev'));

app.get('/api/health', (req, res) => {
  res.json({ ok: true, service: 'Weekday Scheduling Control Tower API' });
});

app.use('/api/cases', caseRoutes);
app.use('/api/dashboard', dashboardRoutes);
app.use('/api/templates', templateRoutes);

app.use((error, req, res, next) => {
  console.error(error);
  res.status(error.status || 500).json({ message: error.message || 'Server error' });
});

// Serve frontend in production
const clientBuildPath = path.join(__dirname, '../../client/dist');
app.use(express.static(clientBuildPath));
app.get('*', (req, res) => {
  res.sendFile(path.join(clientBuildPath, 'index.html'));
});

/* ─── Data source priority: Google Sheets → MongoDB → In-memory demo ─── */

const isSheetsConnected = await connectSheets();
if (isSheetsConnected) {
  setRepositoryMode('sheets');
} else {
  const isMongoConnected = await connectDB();
  setRepositoryMode(isMongoConnected ? 'mongo' : 'memory');
}

app.listen(port, () => {
  console.log(`API running on http://localhost:${port}`);
});
