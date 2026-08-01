const Income = require('../models/Income');

/* ===============================
      ADD INCOME
================================ */

exports.addIncome = async (req, res) => {
      try {
            const { source, amount, category, mode, date } = req.body;

            const income = await Income.create({
                  userId: req.user.id,
                  source,
                  amount,
                  category,
                  mode,
                  date,
            });

            res.status(201).json(income);
      } catch (error) {
            res.status(500).json({ message: 'Server error' });
      }
};

/* ===============================
      GET INCOME
================================ */

exports.getIncomes = async (req, res) => {
      try {
            const incomes = await Income.find({
                  userId: req.user.id,
            }).sort({ date: -1 });

            res.json(incomes);
      } catch (error) {
            res.status(500).json({ message: 'Server error' });
      }
};

/* ===============================
      UPDATE INCOME
================================ */

exports.updateIncome = async (req, res) => {
      try {
            const { id } = req.params;

            const income = await Income.findOneAndUpdate({ _id: id, userId: req.user.id }, req.body, { new: true });

            if (!income) {
                  return res.status(404).json({ message: 'Income not found' });
            }

            res.json(income);
      } catch (error) {
            res.status(500).json({ message: 'Server error' });
      }
};

/* ===============================
      DELETE INCOME
================================ */

exports.deleteIncome = async (req, res) => {
      try {
            const { id } = req.params;

            const income = await Income.findOneAndDelete({
                  _id: id,
                  userId: req.user.id,
            });

            if (!income) {
                  return res.status(404).json({ message: 'Income not found' });
            }

            res.json({ message: 'Income deleted' });
      } catch (error) {
            res.status(500).json({ message: 'Server error' });
      }
};
