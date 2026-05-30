const express = require('express');
const router = express.Router();

const rateLimiter = require('../middlewares/rateLimiter');
const apiController = require('../controllers/apiController');

router.post('/api/data', rateLimiter, apiController.createData);

module.exports = router;