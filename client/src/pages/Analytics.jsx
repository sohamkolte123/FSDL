import { useContext, useEffect, useState } from 'react';
import { TransactionContext } from '../context/TransactionContext';
import { ExpensePieChart, MonthlyBarChart, TrendLineChart } from '../components/Charts';
import TransactionTable from '../components/TransactionTable';
import { FiFilter } from 'react-icons/fi';

const Analytics = () => {
  const { summary, fetchSummary, transactions, fetchTransactions } = useContext(TransactionContext);
  const [filterType, setFilterType] = useState('all');
  const [search, setSearch] = useState('');

  useEffect(() => {
    fetchSummary();
    fetchTransactions();
  }, [fetchSummary, fetchTransactions]);

  const filteredTransactions = transactions.filter(t => {
    const matchesType = filterType === 'all' || t.type === filterType;
    const matchesSearch = t.title.toLowerCase().includes(search.toLowerCase()) || 
                          t.description?.toLowerCase().includes(search.toLowerCase()) ||
                          t.category.toLowerCase().includes(search.toLowerCase());
    return matchesType && matchesSearch;
  });

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Advanced Analytics</h1>
        <p className="text-gray-500 mt-1">Deep dive into your spending habits.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
        {/* Category Pie Chart */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Expense by Category</h2>
          <ExpensePieChart data={summary?.pieChartData} />
        </div>

        {/* Monthly Trend */}
        <div className="glass-card p-6">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Income vs Expense Trend</h2>
          <TrendLineChart data={summary?.monthlyData} />
        </div>

        {/* Monthly Bar Chart */}
        <div className="glass-card p-6 lg:col-span-2">
          <h2 className="text-xl font-bold text-gray-800 mb-6">Monthly Breakdown</h2>
          <MonthlyBarChart data={summary?.monthlyData} />
        </div>
      </div>

      <div className="glass-card p-6 mb-8">
        <div className="flex flex-col md:flex-row justify-between items-center mb-6 gap-4">
          <h2 className="text-xl font-bold text-gray-800">All Transactions</h2>
          
          <div className="flex w-full md:w-auto gap-4">
            <div className="relative flex-1 md:w-64">
              <input 
                type="text" 
                placeholder="Search transactions..." 
                className="input-field w-full"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <FiFilter className="text-gray-400" />
              </div>
              <select 
                className="input-field pl-10 bg-white"
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
              >
                <option value="all">All Types</option>
                <option value="income">Income Only</option>
                <option value="expense">Expense Only</option>
              </select>
            </div>
          </div>
        </div>

        <TransactionTable limit={null} />
      </div>
    </div>
  );
};

export default Analytics;
