const axios = require('axios');
const Expense = require('../models/Expense');
const Income = require('../models/Income');
const User = require('../models/User');
const Budget = require('../models/Budget');
const analyzeFinancials = require('../utils/financialAnalysis');

function formatCurrencyINR(value) {
      return `₹${new Intl.NumberFormat('en-IN', {
            maximumFractionDigits: Number.isInteger(value) ? 0 : 2,
      }).format(Number(value) || 0)}`;
}

function formatPercent(value) {
      return `${(Number(value) || 0).toFixed(1)}%`;
}

function formatDateIN(value) {
      const date = new Date(value);
      if (Number.isNaN(date.getTime())) return 'Unknown';
      return date.toLocaleDateString('en-IN');
}

function buildRuleBasedInsights(analysis) {
      const insights = [];

      if (analysis.savingsRate < 10) {
            insights.push({
                  type: 'warning',
                  title: 'Low Savings Buffer',
                  text: `Only ${formatPercent(analysis.savingsRate)} of your income is being saved, which leaves limited room for emergencies.`,
            });
      }

      if (analysis.expenseToIncomeRatio > 90) {
            insights.push({
                  type: 'warning',
                  title: 'High Expense-to-Income Ratio',
                  text: `Expenses are consuming ${formatPercent(analysis.expenseToIncomeRatio)} of total income, so financial pressure is currently high.`,
            });
      }

      insights.push({
            type: analysis.trend === 'increasing' ? 'warning' : 'trend',
            title: 'Expense Trend',
            text: `Expense trend is ${analysis.trend} with a ${formatPercent(Math.abs(analysis.growthRate))} change between the latest two monthly periods.`,
      });

      insights.push({
            type: 'trend',
            title: '30-Day Spend Movement',
            text: `In the last 30 days, spending reached ${formatCurrencyINR(analysis.recentExpenseTotal)} compared with ${formatCurrencyINR(analysis.previousExpenseTotal)} in the prior 30-day window.`,
      });

      insights.push({
            type: 'trend',
            title: 'Future Prediction',
            text: `If the current pattern continues, next period expense may reach about ${formatCurrencyINR(Math.round(analysis.forecastExpense))}.`,
      });

      if (analysis.topCategory && analysis.totalExpense > 0) {
            insights.push({
                  type: analysis.topPercent > 45 ? 'warning' : 'trend',
                  title: 'Category Concentration',
                  text: `${analysis.topCategory} contributes ${formatPercent(analysis.topPercent)} of total expenses.`,
            });
      }

      insights.push({
            type: analysis.savingsRate >= 20 ? 'positive' : 'tip',
            title: 'Savings Rate',
            text: `You are currently saving ${formatPercent(analysis.savingsRate)} of total income.`,
      });

      if (analysis.role === 'student') {
            if (analysis.currentMonthBudget > 0) {
                  insights.push({
                        type: analysis.budgetUtilization > 100 ? 'warning' : analysis.budgetUtilization > 80 ? 'trend' : 'positive',
                        title: 'Budget Position',
                        text: `This month you have used ${formatPercent(analysis.budgetUtilization)} of the student budget of ${formatCurrencyINR(analysis.currentMonthBudget)}.`,
                  });
            } else {
                  insights.push({
                        type: 'tip',
                        title: 'Budget Not Set',
                        text: 'Set a monthly budget to unlock more accurate student-specific warnings and guidance.',
                  });
            }
      }

      if (analysis.role === 'salaried') {
            insights.push({
                  type: analysis.currentMonthNet >= 0 ? 'positive' : 'warning',
                  title: 'Salary Cash Position',
                  text: `Current-month net surplus stands at ${formatCurrencyINR(analysis.currentMonthNet)} after comparing income and expenses.`,
            });
      }

      if (analysis.role === 'msme') {
            insights.push({
                  type: analysis.currentMonthNet >= 0 ? 'positive' : 'warning',
                  title: 'Operating Cash Position',
                  text: `Current-month operating balance is ${formatCurrencyINR(analysis.currentMonthNet)} after revenue and expense activity.`,
            });
      }

      analysis.suggestions.forEach((suggestion, index) => {
            insights.push({
                  type: 'tip',
                  title: index === 0 ? 'Priority Recommendation' : 'Recommendation',
                  text: suggestion,
            });
      });

      return insights;
}

function buildPromptPayload(user, analysis) {
      return {
            role: analysis.role,
            userProfile: {
                  name: user?.name || 'User',
                  role: analysis.role,
            },
            summary: {
                  totalIncome: analysis.totalIncome,
                  totalExpense: analysis.totalExpense,
                  savings: analysis.savings,
                  savingsRate: Number(analysis.savingsRate.toFixed(2)),
                  expenseToIncomeRatio: Number(analysis.expenseToIncomeRatio.toFixed(2)),
                  currentMonthIncome: analysis.currentMonthIncome,
                  currentMonthExpense: analysis.currentMonthExpense,
                  currentMonthNet: analysis.currentMonthNet,
                  currentMonthBudget: analysis.currentMonthBudget,
                  budgetUtilization: Number(analysis.budgetUtilization.toFixed(2)),
                  budgetRemaining: analysis.budgetRemaining,
                  topCategory: analysis.topCategory,
                  topPercent: Number(analysis.topPercent.toFixed(2)),
                  trend: analysis.trend,
                  growthRate: Number(analysis.growthRate.toFixed(2)),
                  rolling30DayGrowth: Number(analysis.rolling30DayGrowth.toFixed(2)),
                  forecastExpense: Math.round(analysis.forecastExpense),
                  score: Number(analysis.score.toFixed(1)),
            },
            risks: analysis.risks,
            suggestions: analysis.suggestions,
            topExpenseCategories: analysis.expenseCategories,
            topIncomeSources: analysis.incomeSources,
            monthlyExpenseSeries: analysis.expenseSeries,
            monthlyIncomeSeries: analysis.incomeSeries,
            recentExpenses: analysis.recentExpenses,
            recentIncomes: analysis.recentIncomes,
      };
}

function sanitizeAiInsights(aiInsights = []) {
      return aiInsights
            .filter((insight) => insight && typeof insight === 'object')
            .map((insight) => ({
                  type: ['warning', 'trend', 'tip', 'positive'].includes(insight.type) ? insight.type : 'trend',
                  title: String(insight.title || 'Insight').trim(),
                  text: String(insight.text || '').trim(),
            }))
            .filter((insight) => insight.title && insight.text);
}

exports.detectCategory = async (req, res) => {
      try {
            const { description, categories } = req.body;
            const allowedCategories =
                  Array.isArray(categories) && categories.length
                        ? categories.map((category) => String(category).trim()).filter(Boolean)
                        : ['Other'];

            if (!description) {
                  return res.json({ category: 'Other' });
            }

            const response = await axios.post(
                  'https://api.groq.com/openai/v1/chat/completions',
                  {
                        model: 'llama-3.1-8b-instant',
                        messages: [
                              {
                                    role: 'user',
                                    content: `Classify this expense into ONE category only from this list: ${allowedCategories.join(', ')}. Return ONLY one exact category name from the list and nothing else. Expense: ${description}`,
                              },
                        ],
                  },
                  {
                        headers: {
                              Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
                              'Content-Type': 'application/json',
                        },
                  },
            );

            const rawCategory = response.data.choices[0].message.content.trim();
            const normalizedRaw = rawCategory.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
            const matchedCategory =
                  allowedCategories.find(
                        (category) => category.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim() === normalizedRaw,
                  ) ||
                  allowedCategories.find((category) =>
                        normalizedRaw.includes(category.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim()),
                  ) ||
                  'Other';

            res.json({ category: matchedCategory });
      } catch (error) {
            console.error('GROQ ERROR:', error.response?.data || error.message);
            res.json({ category: 'Other' });
      }
};

exports.getInsights = async (req, res) => {
      try {
            const userId = req.user.id;
            const authRole = req.user.role || req.user.accountType || null;
            const user = await User.findById(userId).lean();

            if (!user) {
                  return res.status(404).json({ message: 'User not found' });
            }

            const role = authRole || user.accountType || 'general';
            const currentMonth = new Date().toISOString().slice(0, 7);

            const [expenses, incomes, budget] = await Promise.all([
                  Expense.find({ userId }).sort({ date: 1 }).lean(),
                  Income.find({ userId }).sort({ date: 1 }).lean(),
                  Budget.findOne({ userId, month: currentMonth }).lean(),
            ]);

            const analysis = analyzeFinancials(expenses, incomes, {
                  role,
                  budget,
                  now: new Date(),
            });

            const ruleBasedInsights = buildRuleBasedInsights(analysis);
            let aiInsights = [];

            try {
                  const aiResponse = await axios.post(
                        'https://api.groq.com/openai/v1/chat/completions',
                        {
                              model: 'llama-3.1-8b-instant',
                              messages: [
                                    {
                                          role: 'system',
                                          content:
                                                'You are a senior Indian financial advisor. Give practical role-aware insights in Indian context only. Use INR currency only. Never use dollars. Respond with strict JSON only.',
                                    },
                                    {
                                          role: 'user',
                                          content: `
Generate 6 to 8 role-specific financial insights for this logged-in user.

Rules:
- The role is critical. Tailor advice exactly for the provided role.
- Use only the supplied user data.
- All money must be expressed in INR using the rupee symbol.
- Keep each insight short, specific, and actionable.
- Avoid repeating the same idea.
- Cover warnings, trends, positives, and recommendations when supported by data.

Return ONLY valid JSON:
[
  { "type": "warning", "title": "...", "text": "..." },
  { "type": "trend", "title": "...", "text": "..." },
  { "type": "tip", "title": "...", "text": "..." },
  { "type": "positive", "title": "...", "text": "..." }
]

User financial context:
${JSON.stringify(buildPromptPayload(user, analysis), null, 2)}
`,
                                    },
                              ],
                        },
                        {
                              headers: {
                                    Authorization: `Bearer ${process.env.GROQ_API_KEY}`,
                                    'Content-Type': 'application/json',
                              },
                        },
                  );

                  aiInsights = sanitizeAiInsights(JSON.parse(aiResponse.data.choices[0].message.content));
            } catch (err) {
                  console.log('AI failed, fallback used');
            }

            const score = analysis.score.toFixed(1);

            res.json({
                  insights: [...ruleBasedInsights, ...aiInsights],
                  score,
            });
      } catch (err) {
            console.error(err);
            res.status(500).json({ message: 'Insights error' });
      }
};
