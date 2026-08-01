const Expense = require('../models/Expense');
const Income = require('../models/Income');
const mongoose = require('mongoose');

exports.addExpense = async (req, res) => {
      try {
            const { description, amount, category, mode, date } = req.body;

            const expense = await Expense.create({
                  userId: req.user.id,
                  description,
                  amount,
                  category,
                  mode,
                  date,
            });

            res.status(201).json(expense);
      } catch (error) {
            res.status(500).json({ message: 'Server error' });
      }
};

exports.getExpenses = async (req, res) => {
      try {
            const expenses = await Expense.find({
                  userId: req.user.id,
            }).sort({ date: -1 });

            res.json(expenses);
      } catch (error) {
            res.status(500).json({ message: 'Server error' });
      }
};

/* ===============================
      UPDATE EXPENSE
================================ */

exports.updateExpense = async (req, res) => {
      try {
            const { id } = req.params;

            const expense = await Expense.findOneAndUpdate({ _id: id, userId: req.user.id }, req.body, { new: true });

            if (!expense) {
                  return res.status(404).json({ message: 'Expense not found' });
            }

            res.json(expense);
      } catch (error) {
            res.status(500).json({ message: 'Server error' });
      }
};

/* ===============================
      DELETE EXPENSE
================================ */

exports.deleteExpense = async (req, res) => {
      try {
            const { id } = req.params;

            const expense = await Expense.findOneAndDelete({
                  _id: id,
                  userId: req.user.id,
            });

            if (!expense) {
                  return res.status(404).json({ message: 'Expense not found' });
            }

            res.json({ message: 'Expense deleted' });
      } catch (error) {
            res.status(500).json({ message: 'Server error' });
      }
};

// 🔥 CATEGORY SUMMARY
exports.getCategorySummary = async (req, res) => {
      try {
            const range = req.query.range || '3m';

            const now = new Date();
            let startDate = new Date(now);

            switch (range) {
                  case '15d':
                        startDate.setDate(now.getDate() - 15);
                        break;
                  case '1m':
                        startDate.setMonth(now.getMonth() - 1);
                        break;
                  case '2m':
                        startDate.setMonth(now.getMonth() - 2);
                        break;
                  case '3m':
                        startDate.setMonth(now.getMonth() - 3);
                        break;
                  case '6m':
                        startDate.setMonth(now.getMonth() - 6);
                        break;
                  case '1y':
                        startDate.setFullYear(now.getFullYear() - 1);
                        break;
                  default:
                        startDate.setMonth(now.getMonth() - 3);
            }

            startDate.setHours(0, 0, 0, 0);

            const [history] = await Expense.aggregate([
                  {
                        $match: {
                              userId: new mongoose.Types.ObjectId(req.user.id),
                        },
                  },
                  {
                        $group: {
                              _id: null,
                              earliestExpenseDate: { $min: '$date' },
                              latestExpenseDate: { $max: '$date' },
                        },
                  },
            ]);

            const data = await Expense.aggregate([
                  {
                        $match: {
                              userId: new mongoose.Types.ObjectId(req.user.id),
                              date: { $gte: startDate },
                        },
                  },
                  {
                        $group: {
                              _id: '$category',
                              total: { $sum: '$amount' },
                        },
                  },
                  { $sort: { total: -1 } },
            ]);

            res.json({
                  range,
                  startDate,
                  endDate: now,
                  earliestExpenseDate: history?.earliestExpenseDate || null,
                  latestExpenseDate: history?.latestExpenseDate || null,
                  hasSufficientHistory: history?.earliestExpenseDate
                        ? new Date(history.earliestExpenseDate) <= startDate
                        : false,
                  data,
            });
      } catch (err) {
            res.status(500).json({ message: 'Server error' });
      }
};

exports.getMonthlySummary = async (req, res) => {
      try {
            const range = req.query.range || '3m';

            const now = new Date();
            let startDate = new Date(now);

            // 🔥 RANGE LOGIC
            switch (range) {
                  case '15d':
                        startDate.setDate(now.getDate() - 15);
                        break;
                  case '1m':
                        startDate.setMonth(now.getMonth() - 1);
                        break;
                  case '2m':
                        startDate.setMonth(now.getMonth() - 2);
                        break;
                  case '3m':
                        startDate.setMonth(now.getMonth() - 3);
                        break;
                  case '6m':
                        startDate.setMonth(now.getMonth() - 6);
                        break;
                  case '1y':
                        startDate.setFullYear(now.getFullYear() - 1);
                        break;
                  default:
                        startDate.setMonth(now.getMonth() - 3);
            }

            startDate.setHours(0, 0, 0, 0);

            const [history] = await Expense.aggregate([
                  {
                        $match: {
                              userId: new mongoose.Types.ObjectId(req.user.id),
                        },
                  },
                  {
                        $group: {
                              _id: null,
                              earliestExpenseDate: { $min: '$date' },
                              latestExpenseDate: { $max: '$date' },
                        },
                  },
            ]);

            const data = await Expense.aggregate([
                  {
                        $match: {
                              userId: new mongoose.Types.ObjectId(req.user.id),
                              date: { $gte: startDate },
                        },
                  },
                  {
                        $group: {
                              _id: {
                                    year: { $year: '$date' },
                                    month: { $month: '$date' },
                              },
                              total: { $sum: '$amount' },
                        },
                  },
                  { $sort: { '_id.year': 1, '_id.month': 1 } },
            ]);

            res.json({
                  range,
                  startDate,
                  endDate: now,
                  earliestExpenseDate: history?.earliestExpenseDate || null,
                  latestExpenseDate: history?.latestExpenseDate || null,
                  hasSufficientHistory: history?.earliestExpenseDate
                        ? new Date(history.earliestExpenseDate) <= startDate
                        : false,
                  data,
            });
      } catch (err) {
            res.status(500).json({ message: 'Server error' });
      }
};

exports.getFinancialSummary = async (req, res) => {
      try {
            const expenses = await Expense.aggregate([
                  { $match: { userId: new mongoose.Types.ObjectId(req.user.id) } },
                  {
                        $group: {
                              _id: null,
                              total: { $sum: '$amount' },
                        },
                  },
            ]);

            const incomes = await Income.aggregate([
                  { $match: { userId: new mongoose.Types.ObjectId(req.user.id) } },
                  {
                        $group: {
                              _id: null,
                              total: { $sum: '$amount' },
                        },
                  },
            ]);

            res.json({
                  expense: expenses[0]?.total || 0,
                  income: incomes[0]?.total || 0,
            });
      } catch (err) {
            res.status(500).json({ message: 'Server error' });
      }
};
