const express = require('express');
const router = express.Router();

const authMiddleware = require('../middleware/authMiddleware');

const {
      addExpense,
      getExpenses,
      updateExpense,
      deleteExpense,
      getCategorySummary,
      getMonthlySummary,
      getFinancialSummary,
} = require('../controllers/expenseController');

router.post('/', authMiddleware, addExpense);
router.get('/', authMiddleware, getExpenses);
router.put('/:id', authMiddleware, updateExpense);
router.delete('/:id', authMiddleware, deleteExpense);
router.get('/category-summary', authMiddleware, getCategorySummary);
router.get('/monthly-summary', authMiddleware, getMonthlySummary);
router.get('/financial-summary', authMiddleware, getFinancialSummary);

module.exports = router;
