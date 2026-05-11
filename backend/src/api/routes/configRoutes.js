const express = require('express');
const router = express.Router();
const configController = require('../controllers/configController');
const verifyToken = require('../middlewares/authMiddleware');

// Panel endpoints (Requires Firebase Auth)
router.get('/', verifyToken, configController.getAll);
router.post('/', verifyToken, configController.create);
router.put('/:id', verifyToken, configController.update);

// Mobile app endpoint (Public with API Token check - middleware added in server.js or here)
// For now, let's just make it public or add a simple token check middleware
router.get('/serve', configController.getAppConfig);

module.exports = router;
