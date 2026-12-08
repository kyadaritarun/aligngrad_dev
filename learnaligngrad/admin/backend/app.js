const express = require('express');
const cors = require('cors');
const { corsOrigin } = require('./src/config/cors');
const { getDB } = require('./src/config/database');
const razorpay = require('./src/config/razorpay');
const apiRoutes = require('./src/routes');
const errorHandler = require('./src/middleware/errorHandler');

const app = express();
app.use(cors({ origin: corsOrigin() }));
app.use(express.json({ limit: '1mb' }));

app.get('/health', async (req, res) => {
  try {
    await getDB().query('SELECT 1');
    return res.json({
      success: true,
      service: 'learnaligngrad-admin-backend',
      database: 'ACTIVE',
      razorpayConfigured: razorpay.isConfigured()
    });
  } catch (err) {
    return res.status(503).json({
      success: false,
      service: 'learnaligngrad-admin-backend',
      database: 'INACTIVE',
      error: err.message
    });
  }
});

app.use('/api', apiRoutes);
app.use((req, res) => res.status(404).json({ success: false, error: 'Endpoint not found.' }));
app.use(errorHandler);

module.exports = app;
