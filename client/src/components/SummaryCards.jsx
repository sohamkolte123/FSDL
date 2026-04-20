import { FiDollarSign, FiArrowUpCircle, FiArrowDownCircle } from 'react-icons/fi';

const SummaryCards = ({ summary }) => {
  const balance = summary?.balance || 0;
  const income = summary?.totalIncome || 0;
  const expense = summary?.totalExpense || 0;

  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
      {/* Balance Card */}
      <div className="glass-card p-6 bg-gradient-to-br from-indigo-600 via-purple-600 to-fuchsia-600 text-white border-none shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:scale-[1.02] transition-transform duration-300">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-indigo-100 font-medium tracking-wide uppercase text-sm">Total Balance</h3>
          <div className="p-2 bg-white/20 rounded-lg backdrop-blur-md">
            <FiDollarSign className="text-2xl text-white" />
          </div>
        </div>
        <p className="text-4xl font-extrabold tracking-tight">${balance.toLocaleString()}</p>
        <p className="text-sm mt-4 text-indigo-50 font-medium bg-white/10 inline-block px-3 py-1 rounded-full space-x-1">
          {balance >= 0 ? "🎉 Looking good!" : "⚠️ You are in the negative!"}
        </p>
      </div>

      {/* Income Card */}
      <div className="glass-card p-6 bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 text-white border-none shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:scale-[1.02] transition-transform duration-300">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-emerald-50 font-medium tracking-wide uppercase text-sm">Total Income</h3>
          <div className="p-2 bg-white/20 rounded-lg backdrop-blur-md">
            <FiArrowUpCircle className="text-2xl text-white" />
          </div>
        </div>
        <p className="text-4xl font-extrabold tracking-tight">${income.toLocaleString()}</p>
      </div>

      {/* Expense Card */}
      <div className="glass-card p-6 bg-gradient-to-br from-rose-500 via-red-500 to-orange-500 text-white border-none shadow-[0_8px_30px_rgb(0,0,0,0.12)] hover:scale-[1.02] transition-transform duration-300">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-rose-50 font-medium tracking-wide uppercase text-sm">Total Expense</h3>
          <div className="p-2 bg-white/20 rounded-lg backdrop-blur-md">
            <FiArrowDownCircle className="text-2xl text-white" />
          </div>
        </div>
        <p className="text-4xl font-extrabold tracking-tight">${expense.toLocaleString()}</p>
      </div>
    </div>
  );
};

export default SummaryCards;
