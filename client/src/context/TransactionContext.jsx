import React, { createContext, useState, useCallback } from 'react';
import api from '../services/api';
import toast from 'react-hot-toast';

export const TransactionContext = createContext();

export const TransactionProvider = ({ children }) => {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchSummary = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/transactions/summary');
      setSummary(data);
      // We will also just use recent transactions from summary to populate transactions initially 
      // or we can fetch full transactions
    } catch (error) {
      console.error('Error fetching summary:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  const fetchTransactions = useCallback(async () => {
    try {
      setLoading(true);
      const { data } = await api.get('/transactions');
      setTransactions(data);
    } catch (error) {
      toast.error('Failed to load transactions');
    } finally {
      setLoading(false);
    }
  }, []);

  const addTransaction = async (transaction) => {
    try {
      const { data } = await api.post('/transactions', transaction);
      setTransactions(prev => [data, ...prev]);
      toast.success('Transaction added successfully!');
      fetchSummary(); // Refresh summary stats
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add transaction');
      return false;
    }
  };

  const deleteTransaction = async (id) => {
    try {
      await api.delete(`/transactions/${id}`);
      setTransactions(prev => prev.filter(t => t._id !== id));
      toast.success('Transaction deleted');
      fetchSummary();
    } catch (error) {
      toast.error('Failed to delete transaction');
    }
  };

  const updateTransaction = async (id, transaction) => {
    try {
      const { data } = await api.put(`/transactions/${id}`, transaction);
      setTransactions(prev => prev.map(t => (t._id === id ? data : t)));
      toast.success('Transaction updated');
      fetchSummary();
      return true;
    } catch (error) {
      toast.error('Failed to update transaction');
      return false;
    }
  };

  return (
    <TransactionContext.Provider value={{
      transactions,
      summary,
      loading,
      fetchSummary,
      fetchTransactions,
      addTransaction,
      deleteTransaction,
      updateTransaction
    }}>
      {children}
    </TransactionContext.Provider>
  );
};
