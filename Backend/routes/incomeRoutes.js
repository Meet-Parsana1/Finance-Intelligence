const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');

const { addIncome, getIncomes, deleteIncome, updateIncome } = require('../controllers/incomeController');

router.post('/', authMiddleware, addIncome);
router.get('/', authMiddleware, getIncomes);
router.put('/:id', authMiddleware, updateIncome);
router.delete('/:id', authMiddleware, deleteIncome);

module.exports = router;
