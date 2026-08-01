function toNumber(value) {
      const numericValue = Number(value);
      return Number.isFinite(numericValue) ? numericValue : 0;
}

function parseDate(value) {
      const parsed = new Date(value);
      return Number.isNaN(parsed.getTime()) ? null : parsed;
}

function sortByDateAsc(records = []) {
      return [...records].sort((a, b) => {
            const aDate = parseDate(a.date);
            const bDate = parseDate(b.date);
            return (aDate?.getTime() || 0) - (bDate?.getTime() || 0);
      });
}

function formatMonthKey(date) {
      return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

function formatMonthLabel(monthKey) {
      const [year, month] = monthKey.split('-').map(Number);
      return new Date(year, month - 1, 1).toLocaleDateString('en-IN', {
            month: 'short',
            year: 'numeric',
      });
}

function sumAmounts(records = []) {
      return records.reduce((sum, record) => sum + toNumber(record.amount), 0);
}

function groupTotals(records = [], fieldName) {
      return records.reduce((accumulator, record) => {
            const key = record?.[fieldName] || 'Other';
            accumulator[key] = (accumulator[key] || 0) + toNumber(record.amount);
            return accumulator;
      }, {});
}

function mapEntriesToTopList(entryMap = {}, maxItems = 5) {
      return Object.entries(entryMap)
            .sort((a, b) => b[1] - a[1])
            .slice(0, maxItems)
            .map(([name, amount]) => ({ name, amount }));
}

function buildMonthlyTotals(records = []) {
      const monthlyTotals = {};

      records.forEach((record) => {
            const date = parseDate(record.date);
            if (!date) return;

            const key = formatMonthKey(date);
            monthlyTotals[key] = (monthlyTotals[key] || 0) + toNumber(record.amount);
      });

      return monthlyTotals;
}

function buildMonthlySeries(records = [], maxPoints = 6) {
      const monthlyTotals = buildMonthlyTotals(records);
      const sortedKeys = Object.keys(monthlyTotals).sort();
      const trimmedKeys = sortedKeys.slice(-maxPoints);

      return trimmedKeys.map((key) => ({
            key,
            label: formatMonthLabel(key),
            total: monthlyTotals[key],
      }));
}

function filterByRollingDays(records = [], days, referenceDate = new Date()) {
      const endDate = new Date(referenceDate);
      endDate.setHours(23, 59, 59, 999);

      const startDate = new Date(endDate);
      startDate.setDate(startDate.getDate() - days);
      startDate.setHours(0, 0, 0, 0);

      return records.filter((record) => {
            const date = parseDate(record.date);
            return date && date >= startDate && date <= endDate;
      });
}

function getCurrentMonthWindow(referenceDate = new Date()) {
      return {
            start: new Date(referenceDate.getFullYear(), referenceDate.getMonth(), 1, 0, 0, 0, 0),
            end: new Date(referenceDate.getFullYear(), referenceDate.getMonth() + 1, 0, 23, 59, 59, 999),
      };
}

function filterByWindow(records = [], startDate, endDate) {
      return records.filter((record) => {
            const date = parseDate(record.date);
            return date && date >= startDate && date <= endDate;
      });
}

function calculateGrowthRate(previousValue, currentValue) {
      if (!previousValue && !currentValue) return 0;
      if (!previousValue) return 100;
      return ((currentValue - previousValue) / previousValue) * 100;
}

function getTrendDirection(growthRate) {
      if (growthRate > 10) return 'increasing';
      if (growthRate < -10) return 'decreasing';
      return 'stable';
}

function clampScore(value) {
      return Math.max(0, Math.min(10, value));
}

function buildRoleSpecificSuggestions(role, context) {
      const suggestions = [];
      const {
            savingsRate,
            expenseToIncomeRatio,
            topCategory,
            topPercent,
            currentMonthBudget,
            budgetUtilization,
            currentMonthNet,
      } = context;

      if (role === 'student') {
            if (currentMonthBudget > 0) {
                  if (budgetUtilization >= 90) {
                        suggestions.push('Your student budget is nearly exhausted. Pause non-essential spending until the next cycle.');
                  } else if (budgetUtilization >= 70) {
                        suggestions.push('You are approaching your monthly student budget cap. Keep the remaining balance for essentials.');
                  } else {
                        suggestions.push('Your spending is still within budget. Preserve this buffer for academic and daily essentials.');
                  }
            } else {
                  suggestions.push('Set a monthly student budget so the system can measure overspending and savings discipline accurately.');
            }

            if (topPercent >= 40) {
                  suggestions.push(`A large part of your spend is in ${topCategory}. Cap that category before it crowds out essentials.`);
            }

            if (savingsRate > 15) {
                  suggestions.push('Channel a small fixed amount into an RD or beginner SIP to build early savings discipline.');
            }
      }

      if (role === 'salaried') {
            if (savingsRate < 20) {
                  suggestions.push('Build a stronger salary surplus before taking on new long-term obligations or investments.');
            } else {
                  suggestions.push('Your salary surplus can support disciplined SIP or mutual fund investing after emergency reserves are secured.');
            }

            if (expenseToIncomeRatio > 80) {
                  suggestions.push('Your expenses are consuming most of your income. Audit recurring bills and lifestyle subscriptions first.');
            }

            if (topPercent >= 35) {
                  suggestions.push(`Review the ${topCategory} category closely. A single high-cost category is shaping most of your monthly cash flow.`);
            }
      }

      if (role === 'msme') {
            if (currentMonthNet < 0) {
                  suggestions.push('Current-month cash flow is negative. Slow discretionary outflow and prioritize receivable collection immediately.');
            } else {
                  suggestions.push('Positive operating surplus gives room to reinvest selectively into growth or strengthen working capital.');
            }

            if (expenseToIncomeRatio > 85) {
                  suggestions.push('Operating costs are too close to revenue. Renegotiate vendor costs and tighten category-level controls.');
            }

            if (topPercent >= 35) {
                  suggestions.push(`The ${topCategory} category is dominating business expenses. Validate whether that spend is directly supporting revenue.`);
            }
      }

      if (!suggestions.length) {
            suggestions.push('Maintain consistent tracking so the advisor can surface stronger and more personalized financial actions.');
      }

      return suggestions;
}

function buildRiskSignals(role, context) {
      const risks = [];
      const {
            savingsRate,
            topCategory,
            topPercent,
            trend,
            expenseToIncomeRatio,
            currentMonthBudget,
            budgetUtilization,
            currentMonthNet,
      } = context;

      if (savingsRate < 10) risks.push('Low savings buffer');
      if (topPercent > 50) risks.push(`Heavy concentration in ${topCategory}`);
      if (trend === 'increasing') risks.push('Expenses are rising');
      if (expenseToIncomeRatio > 90) risks.push('Expense-to-income ratio is critical');

      if (role === 'student' && currentMonthBudget > 0 && budgetUtilization > 100) {
            risks.push('Monthly budget exceeded');
      }

      if (role === 'msme' && currentMonthNet < 0) {
            risks.push('Negative business cash flow this month');
      }

      return risks;
}

function buildAdvisorContext(expenses = [], incomes = [], options = {}) {
      const role = options.role || 'general';
      const now = options.now instanceof Date ? options.now : new Date();
      const budget = options.budget || null;

      const sortedExpenses = sortByDateAsc(expenses);
      const sortedIncomes = sortByDateAsc(incomes);

      const totalExpense = sumAmounts(sortedExpenses);
      const totalIncome = sumAmounts(sortedIncomes);
      const savings = totalIncome - totalExpense;
      const savingsRate = totalIncome > 0 ? (savings / totalIncome) * 100 : 0;
      const expenseToIncomeRatio = totalIncome > 0 ? (totalExpense / totalIncome) * 100 : totalExpense > 0 ? 100 : 0;

      const expenseCategories = groupTotals(sortedExpenses, 'category');
      const incomeSources = groupTotals(sortedIncomes, 'source');
      const rankedExpenseCategories = mapEntriesToTopList(expenseCategories, 6);
      const rankedIncomeSources = mapEntriesToTopList(incomeSources, 6);

      const topCategory = rankedExpenseCategories[0]?.name || 'Other';
      const topCategoryAmount = rankedExpenseCategories[0]?.amount || 0;
      const topPercent = totalExpense > 0 ? (topCategoryAmount / totalExpense) * 100 : 0;

      const expenseSeries = buildMonthlySeries(sortedExpenses, 6);
      const incomeSeries = buildMonthlySeries(sortedIncomes, 6);
      const latestExpense = expenseSeries[expenseSeries.length - 1]?.total || 0;
      const previousExpense = expenseSeries[expenseSeries.length - 2]?.total || 0;
      const growthRate = calculateGrowthRate(previousExpense, latestExpense);
      const trend = getTrendDirection(growthRate);
      const forecastExpense = latestExpense > 0 ? latestExpense * (1 + growthRate / 100) : totalExpense;

      const last30DaysExpenses = filterByRollingDays(sortedExpenses, 30, now);
      const previous30DaysEnd = new Date(now);
      previous30DaysEnd.setDate(previous30DaysEnd.getDate() - 30);
      const previous30DaysExpenses = filterByRollingDays(sortedExpenses, 30, previous30DaysEnd);
      const recentExpenseTotal = sumAmounts(last30DaysExpenses);
      const previousExpenseTotal = sumAmounts(previous30DaysExpenses);
      const rolling30DayGrowth = calculateGrowthRate(previousExpenseTotal, recentExpenseTotal);

      const currentMonthWindow = getCurrentMonthWindow(now);
      const currentMonthExpenses = filterByWindow(sortedExpenses, currentMonthWindow.start, currentMonthWindow.end);
      const currentMonthIncomes = filterByWindow(sortedIncomes, currentMonthWindow.start, currentMonthWindow.end);
      const currentMonthExpense = sumAmounts(currentMonthExpenses);
      const currentMonthIncome = sumAmounts(currentMonthIncomes);
      const currentMonthNet = currentMonthIncome - currentMonthExpense;
      const currentMonthBudget = budget?.monthlyBudget ? toNumber(budget.monthlyBudget) : 0;
      const initialBudget = budget?.initialBudget ? toNumber(budget.initialBudget) : 0;
      const editCount = budget?.editCount ? toNumber(budget.editCount) : 0;
      const budgetUtilization = currentMonthBudget > 0 ? (currentMonthExpense / currentMonthBudget) * 100 : 0;
      const budgetRemaining = currentMonthBudget > 0 ? currentMonthBudget - currentMonthExpense : 0;

      const scoreBase =
            (savingsRate > 30 ? 4 : savingsRate > 20 ? 3 : savingsRate > 10 ? 2 : 1) +
            (topPercent < 30 ? 3 : topPercent < 50 ? 2 : 1) +
            (trend === 'decreasing' ? 3 : trend === 'stable' ? 2 : 1);

      const score = clampScore(scoreBase);

      const sharedContext = {
            totalIncome,
            totalExpense,
            savings,
            savingsRate,
            expenseToIncomeRatio,
            topCategory,
            topPercent,
            trend,
            growthRate,
            forecastExpense,
            currentMonthIncome,
            currentMonthExpense,
            currentMonthNet,
            currentMonthBudget,
            initialBudget,
            editCount,
            budgetUtilization,
            budgetRemaining,
      };

      return {
            role,
            totalIncome,
            totalExpense,
            savings,
            savingsRate,
            expenseToIncomeRatio,
            topCategory,
            topPercent,
            trend,
            growthRate,
            forecastExpense,
            currentMonthIncome,
            currentMonthExpense,
            currentMonthNet,
            currentMonthBudget,
            initialBudget,
            editCount,
            budgetUtilization,
            budgetRemaining,
            score,
            risks: buildRiskSignals(role, sharedContext),
            suggestions: buildRoleSpecificSuggestions(role, sharedContext),
            expenseCategories: rankedExpenseCategories,
            incomeSources: rankedIncomeSources,
            expenseSeries,
            incomeSeries,
            recentExpenseTotal,
            previousExpenseTotal,
            rolling30DayGrowth,
            currentMonthWindow: {
                  start: currentMonthWindow.start,
                  end: currentMonthWindow.end,
            },
            recentExpenses: sortByDateAsc(expenses)
                  .slice(-5)
                  .reverse()
                  .map((expense) => ({
                        description: expense.description,
                        category: expense.category,
                        amount: toNumber(expense.amount),
                        date: expense.date,
                  })),
            recentIncomes: sortByDateAsc(incomes)
                  .slice(-5)
                  .reverse()
                  .map((income) => ({
                        source: income.source,
                        category: income.category,
                        amount: toNumber(income.amount),
                        date: income.date,
                  })),
      };
}

function analyzeFinancials(expenses, incomes, options = {}) {
      const normalizedOptions = typeof options === 'string' ? { role: options } : options;
      return buildAdvisorContext(expenses, incomes, normalizedOptions);
}

module.exports = analyzeFinancials;
