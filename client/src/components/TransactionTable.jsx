import { useContext, useState } from 'react';
import { TransactionContext } from '../context/TransactionContext';
import { FiTrash2, FiEdit2 } from 'react-icons/fi';
import toast from 'react-hot-toast';

const TransactionTable = ({ limit }) => {
  const { transactions, deleteTransaction } = useContext(TransactionContext);

  const displayTransactions = limit ? transactions.slice(0, limit) : transactions;

  const handleDelete = (id) => {
    if(window.confirm('Are you sure you want to delete this transaction?')) {
      deleteTransaction(id);
    }
  };

  if(!transactions || displayTransactions.length === 0) {
    return (
      <div className="p-8 text-center glass-card border border-dashed border-gray-300">
        <p className="text-gray-500">No transactions found. Add one to get started!</p>
      </div>
    );
  }

  return (
    <div className="glass-card overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-indigo-50/50 border-b border-indigo-100">
              <th className="p-4 font-bold text-indigo-900 text-sm tracking-wider uppercase">Title</th>
              <th className="p-4 font-bold text-indigo-900 text-sm tracking-wider uppercase">Category</th>
              <th className="p-4 font-bold text-indigo-900 text-sm tracking-wider uppercase">Date</th>
              <th className="p-4 font-bold text-indigo-900 text-sm tracking-wider uppercase">Amount</th>
              <th className="p-4 font-bold text-indigo-900 text-sm tracking-wider uppercase text-right">Actions</th>
            </tr>
          </thead>
          <tbody>
            {displayTransactions.map((t) => (
              <tr key={t._id} className="border-b border-gray-100 hover:bg-white/40 transition">
                <td className="p-4">
                  <p className="font-medium text-gray-800">{t.title}</p>
                  {t.description && <p className="text-xs text-gray-400 capitalize truncate max-w-[200px]">{t.description}</p>}
                </td>
                <td className="p-4">
                  <span className="px-3 py-1 bg-gray-100 text-gray-600 rounded-full text-xs font-medium">
                    {t.category}
                  </span>
                </td>
                <td className="p-4 text-sm text-gray-500">
                  {new Date(t.date).toLocaleDateString()}
                </td>
                <td className="p-4 font-bold">
                  <span className={`px-3 py-1 rounded-full text-sm shadow-sm ${t.type === 'expense' ? 'bg-rose-100 text-rose-700 border border-rose-200' : 'bg-emerald-100 text-emerald-700 border border-emerald-200'}`}>
                    {t.type === 'expense' ? '-' : '+'} ${t.amount.toLocaleString()}
                  </span>
                </td>
                <td className="p-4 flex justify-end gap-2 text-right">
                  <button onClick={() => handleDelete(t._id)} className="p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition" title="Delete">
                    <FiTrash2 />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default TransactionTable;
