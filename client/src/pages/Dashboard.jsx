import { useEffect, useContext, useState } from 'react';
import { TransactionContext } from '../context/TransactionContext';
import SummaryCards from '../components/SummaryCards';
import TransactionTable from '../components/TransactionTable';
import AddTransactionModal from '../components/AddTransactionModal';
import { FiPlus } from 'react-icons/fi';
import { Link } from 'react-router-dom';

const Dashboard = () => {
  const { summary, fetchSummary, fetchTransactions, loading } = useContext(TransactionContext);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetchSummary();
    fetchTransactions();
  }, [fetchSummary, fetchTransactions]);

  if (loading && !summary) {
    return <div className="flex h-full items-center justify-center">Loading dashboard...</div>;
  }

  // Budget Insight logic
  const getInsightMessage = () => {
    if (!summary) return null;
    if (summary.balance < 0) return "Alert: Your expenses have exceeded your income this month. Time to cut back!";
    if (summary.totalExpense > summary.totalIncome * 0.8) return "Watch out! You've spent more than 80% of your income.";
    if (summary.balance > 0) return "Great job! You are maintaining a healthy positive balance.";
    return "Track your first transaction to get insights!";
  };

  return (
    <>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">Dashboard</h1>
          <p className="text-gray-500 mt-1">Welcome back! Here's your financial overview.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="btn-primary flex items-center gap-2"
        >
          <FiPlus /> Add Transaction
        </button>
      </div>

      {summary && (
        <div className="mb-8 p-5 bg-gradient-to-r from-indigo-100 via-purple-100 to-fuchsia-100 border border-indigo-200 rounded-2xl flex items-center gap-5 shadow-sm transform hover:-translate-y-1 transition duration-300">
          <div className="p-3 bg-white/60 rounded-full text-indigo-600 text-2xl shadow-sm backdrop-blur-sm">💡</div>
          <div>
            <h4 className="text-lg font-bold text-indigo-900 tracking-tight">Budget Insight</h4>
            <p className="text-indigo-800 text-sm mt-1 font-medium">{getInsightMessage()}</p>
          </div>
        </div>
      )}

      <SummaryCards summary={summary} />

      <div className="mb-8">
        <div className="flex justify-between items-end mb-4">
          <h2 className="text-xl font-bold text-gray-800">Recent Transactions</h2>
          <Link to="/dashboard/analytics" className="text-sm text-primary hover:underline font-medium">
            View Analytics &rarr;
          </Link>
        </div>
        <TransactionTable limit={5} />
      </div>

      <AddTransactionModal 
        isOpen={isModalOpen} 
        onClose={() => setIsModalOpen(false)} 
      />
    </>
  );
};

export default Dashboard;
