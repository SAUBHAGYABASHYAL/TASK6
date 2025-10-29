// src/main.js
const express = require('express');
const routes = require('./routes');
const logger = require('./logger');

const app = express();
const PORT = process.env.PORT || 3001;


logger.info('[MAIN] Starting');

app.use('/', routes);

app.listen(PORT, () => {
  logger.info(`[MAIN] Server running at http://localhost:${PORT}`);
});

process.on('SIGINT', () => {
  logger.info('[MAIN] Stopping');
  process.exit();
});
