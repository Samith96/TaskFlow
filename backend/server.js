// Entry point of the backend: creates the Express app and starts the server.
require('node:dns').setServers(['8.8.8.8', '1.1.1.1']);
require('dotenv').config(); // load variables from .env into process.env

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const taskRoutes = require('./routes/taskRoutes');
const { notFound, errorHandler } = require('./middleware/errorHandler');

const app = express();

// ----- Global middleware -----
app.use(cors({ origin: process.env.CLIENT_URL })); // allow requests from the React app
app.use(express.json());                           // parse JSON request bodies into req.body

// ----- Routes -----
app.get('/api/health', (req, res) => res.json({ status: 'ok' })); // quick check that the API is alive
app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);

// ----- Error handling (must come AFTER the routes) -----
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Connect to the database first, then start accepting requests.
connectDB().then(() => {
  app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
});