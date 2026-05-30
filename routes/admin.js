const express = require('express');
const router = express.Router();

const adminController = require('../controllers/adminController');

router.get('/admin/logs', adminController.getLogs);
router.get('/admin/count', adminController.getCount);
router.get('/debug', adminController.getDebug);

module.exports = router;