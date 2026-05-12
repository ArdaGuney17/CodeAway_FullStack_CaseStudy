require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Middleware to check pre-defined API token for serving endpoint
const checkApiToken = (req, res, next) => {
  const token = req.headers['x-api-token'] || req.query.api_token;
  if (token !== process.env.MOBILE_API_TOKEN) {
    return res.status(403).json({ error: 'Forbidden: Invalid API Token' });
  }
  next();
};

const configRoutes = require('./src/api/routes/configRoutes');
const aiRoutes = require('./src/api/routes/aiRoutes');

// Public serving endpoint with token check
app.use('/api/configs/serve', checkApiToken); 

// Routes
app.use('/api/configs', configRoutes);
app.use('/api/ai', aiRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date() });
});

app.listen(PORT, () => {
  console.log(`Backend server is running on port ${PORT}`);
});
