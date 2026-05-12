const express = require('express');
const router = express.Router();
const aiController = require('../controllers/aiController');
const verifyToken = require('../middlewares/authMiddleware');

// AI endpoints (Requires Firebase Auth)
router.post('/suggest', verifyToken, aiController.suggest);

module.exports = router;
