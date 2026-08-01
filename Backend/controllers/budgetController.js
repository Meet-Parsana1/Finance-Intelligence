const Budget = require('../models/Budget');
const Expense = require('../models/Expense');

exports.setBudget = async (req, res) => {
      try {
            const userId = req.user.id;
            const { monthlyBudget } = req.body;

            const currentMonth = new Date().toISOString().slice(0, 7);

            let budget = await Budget.findOne({ userId, month: currentMonth });

            // 🔥 Calculate current month spending
            const expenses = await Expense.find({ userId });

            const now = new Date();
            const spent = expenses
                  .filter((e) => {
                        const d = new Date(e.date);
                        return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
                  })
                  .reduce((sum, e) => sum + Number(e.amount), 0);

            // ===============================
            // FIRST TIME SET
            // ===============================
            if (!budget) {
                  budget = await Budget.create({
                        userId,
                        monthlyBudget,
                        initialBudget: monthlyBudget, // ✅ SET ONCE
                        month: currentMonth,
                        editCount: 0,
                  });

                  return res.json(budget);
            }

            // ===============================
            // 🔥 LOCK CONDITION (FIXED)
            // ===============================
            if (spent > budget.initialBudget * 0.5 && budget.editCount >= 1) {
                  return res.status(400).json({
                        message: 'Budget locked after 50% spending',
                  });
            }

            if (budget.editCount >= 3) {
                  return res.status(400).json({
                        message: 'Maximum edit limit reached',
                  });
            }

            // ===============================
            // UPDATE
            // ===============================
            budget.monthlyBudget = monthlyBudget;
            budget.editCount += 1;

            await budget.save();

            res.json(budget);
      } catch (err) {
            res.status(500).json({ message: 'Server error' });
      }
};

/* ===============================
      GET BUDGET
=============================== */
exports.getBudget = async (req, res) => {
      try {
            const userId = req.user.id;
            const currentMonth = new Date().toISOString().slice(0, 7);

            const budget = await Budget.findOne({ userId, month: currentMonth });

            res.json({
                  monthlyBudget: budget ? budget.monthlyBudget : 0,
                  editCount: budget ? budget.editCount : 0,
                  initialBudget: budget ? budget.initialBudget : 0, // ✅ ADD THIS
            });
      } catch (err) {
            console.error(err);
            res.status(500).json({ message: 'Server error' });
      }
};
