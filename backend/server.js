require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const morgan = require('morgan');
const cors = require('cors');
const cron = require('node-cron');

const authRoutes = require('./routes/authRoutes');
const inventoryRoutes = require('./routes/inventoryRoutes');
const { runRiskUpdateJob } = require('./services/monitoringService');

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.json({ message: 'Expiry Tracker API running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/inventory', inventoryRoutes);

const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/expiry-tracker';

mongoose
  .connect(MONGO_URI, {
    // Fail fast when MongoDB isn't running (common local setup issue)
    serverSelectionTimeoutMS: 5000
  })
  .then(() => {
    console.log('MongoDB connected');

    // schedule risk update job every 12 hours
    cron.schedule('0 */12 * * *', () => {
      console.log('Running scheduled risk update job');
      runRiskUpdateJob().catch((err) => console.error('Risk update job error', err));
    });

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error('MongoDB connection error.');
    console.error(
      `Tried to connect to MONGO_URI=${MONGO_URI}. Make sure MongoDB is running (or set a MongoDB Atlas URI in backend/.env).`
    );
    console.error(err?.message || err);
    process.exit(1);
  });

