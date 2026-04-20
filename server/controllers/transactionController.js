import Transaction from '../models/Transaction.js';

// @desc    Get all transactions for a user
// @route   GET /api/transactions
// @access  Private
export const getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user._id }).sort({ date: -1 });
    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Add a new transaction
// @route   POST /api/transactions
// @access  Private
export const addTransaction = async (req, res) => {
  const { title, amount, type, category, date, description } = req.body;

  try {
    if (!title || !amount || !type || !category || !date) {
      return res.status(400).json({ message: 'Please provide all required fields' });
    }

    const transaction = await Transaction.create({
      user: req.user._id,
      title,
      amount,
      type,
      category,
      date,
      description,
    });

    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a transaction
// @route   DELETE /api/transactions/:id
// @access  Private
export const deleteTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    // Make sure user owns the transaction
    if (transaction.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    await transaction.deleteOne();

    res.json({ message: 'Transaction removed' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update a transaction
// @route   PUT /api/transactions/:id
// @access  Private
export const updateTransaction = async (req, res) => {
  try {
    const transaction = await Transaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ message: 'Transaction not found' });
    }

    if (transaction.user.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: 'User not authorized' });
    }

    const updatedTransaction = await Transaction.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json(updatedTransaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get Dashboard Summary & Analytics
// @route   GET /api/transactions/summary
// @access  Private
export const getDashboardSummary = async (req, res) => {
  try {
    const transactions = await Transaction.find({ user: req.user._id });

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(t => {
      if (t.type === 'income') totalIncome += t.amount;
      if (t.type === 'expense') totalExpense += t.amount;
    });

    const balance = totalIncome - totalExpense;

    // Categories breakdown for Pie Chart
    const categoryBreakdown = transactions.reduce((acc, t) => {
      if (t.type === 'expense') {
        acc[t.category] = (acc[t.category] || 0) + t.amount;
      }
      return acc;
    }, {});

    const pieChartData = Object.keys(categoryBreakdown).map(key => ({
      name: key,
      value: categoryBreakdown[key]
    }));

    // Monthly breakdown for Bar/Line Chart (last 6 months e.g.)
    // Simple basic grouping by month-year
    const monthlyDataMap = {};
    transactions.forEach(t => {
      const d = new Date(t.date);
      const monthYear = `${d.toLocaleString('default', { month: 'short' })} ${d.getFullYear()}`;
      if (!monthlyDataMap[monthYear]) {
        monthlyDataMap[monthYear] = { name: monthYear, income: 0, expense: 0 };
      }
      if (t.type === 'income') monthlyDataMap[monthYear].income += t.amount;
      if (t.type === 'expense') monthlyDataMap[monthYear].expense += t.amount;
    });

    const monthlyData = Object.values(monthlyDataMap);

    res.json({
      totalIncome,
      totalExpense,
      balance,
      pieChartData,
      monthlyData,
      recentTransactions: transactions.sort((a,b) => new Date(b.date) - new Date(a.date)).slice(0, 5)
    });

  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
