// src/routes.js
const express = require('express');
const router = express.Router();
const counter = require('./counter');
const logger = require('./logger');

// ✅ Root route – prevents "Cannot GET /"
router.get('/', (req, res) => {
  logger.info(`[ENDPOINT] GET '/'`);
  res.send('✅ Tally Counter API is running. Use /counter-read, /counter-increase, or /counter-reset');
});

// ✅ Read current counter value
router.get('/counter-read', (req, res) => {
  logger.info(`[ENDPOINT] GET '/counter-read'`);
  const value = counter.read();
  res.json({ count: value });
});

// ✅ Increase counter by 1
router.get('/counter-increase', (req, res) => {
  logger.info(`[ENDPOINT] GET '/counter-increase'`);
  const value = counter.increase();
  res.json({ count: value });
});

// ✅ Reset counter to 0
router.get('/counter-reset', (req, res) => {
  logger.info(`[ENDPOINT] GET '/counter-reset'`);
  const value = counter.reset();
  res.json({ count: value });
});

module.exports = router;
