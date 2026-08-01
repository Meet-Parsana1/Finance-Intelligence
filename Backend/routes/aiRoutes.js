const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const { getInsights } = require('../controllers/aiController');

const { detectCategory } = require('../controllers/aiController');

router.post('/category', detectCategory);
router.get('/insights', authMiddleware, getInsights);

module.exports = router;
