import { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { TransactionContext } from '../context/TransactionContext';

const Profile = () => {
  const { user } = useContext(AuthContext);
  const { summary } = useContext(TransactionContext);

  return (
    <div className="max-w-3xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">My Profile</h1>
        <p className="text-gray-500 mt-1">Manage your account settings</p>
      </div>

      <div className="glass-card p-8 mb-8 flex flex-col items-center sm:flex-row sm:items-start gap-8">
        <div className="w-32 h-32 bg-indigo-100 rounded-full flex items-center justify-center text-primary font-bold text-5xl shadow-inner">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        
        <div className="flex-1 text-center sm:text-left">
          <h2 className="text-2xl font-bold text-gray-800">{user?.name}</h2>
          <p className="text-gray-500 mb-6">{user?.email}</p>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
              <p className="text-sm text-gray-500">Total Income Added</p>
              <p className="text-xl font-bold text-emerald-600">${summary?.totalIncome?.toLocaleString() || 0}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100">
              <p className="text-sm text-gray-500">Total Expense Tracked</p>
              <p className="text-xl font-bold text-red-600">${summary?.totalExpense?.toLocaleString() || 0}</p>
            </div>
          </div>
        </div>
      </div>
      
      <div className="glass-card p-8">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Account Security</h3>
        <p className="text-gray-600 mb-6 text-sm">Your account is secured with JWT authentication. More settings coming soon.</p>
        <button className="btn-secondary text-red-500 border-red-200 hover:bg-red-50" onClick={() => window.confirm('Are you sure you want to delete your account? This action cannot be undone.')}>
          Delete Account
        </button>
      </div>
    </div>
  );
};

export default Profile;
