require('dotenv').config();
const express = require('express');
const cors = require('cors');
const path = require('path');
const connectDB = require('./config/db');

const authRoutes = require('./routes/auth');
const roleRoutes = require('./routes/roles');
const applicationRoutes = require('./routes/applications');
const matchRoutes = require('./routes/match');
const auditRoutes = require('./routes/audit');

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));

app.get('/health', (_req, res) => {
  res.json({ status: 'ok' });
});

app.use('/api/auth', authRoutes);
app.use('/api/roles', roleRoutes);
app.use('/api/applications', applicationRoutes);
app.use('/api/match', matchRoutes);
app.use('/api/audit', auditRoutes);

app.use((err, _req, res, _next) => res.status(500).json({ message: err.message || 'Internal server error.' }));

const PORT = process.env.PORT || 5000;

connectDB().then(() => {
  app.listen(PORT, () => {
    console.log(`AbhiNeta backend listening on port ${PORT}.`);
  });
});
