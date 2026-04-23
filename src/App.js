import React, { useState, useEffect } from 'react';
import './App.css';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import Summary from './components/Summary';
import Notification from './components/Notification';

function App() {
  const [transactions, setTransactions] = useState([]);
  const [editingTransaction, setEditingTransaction] = useState(null);
  const [notification, setNotification] = useState('');

  useEffect(() => {
    const storedTransactions = JSON.parse(localStorage.getItem('transactions')) || [];
    setTransactions(storedTransactions);
  }, []);

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);

  const addTransaction = (transaction) => {
    setTransactions([...transactions, { ...transaction, id: Date.now() }]);
    setNotification('Transaction added successfully!');
    setTimeout(() => setNotification(''), 2000);
  };

  const updateTransaction = (updatedTransaction) => {
    setTransactions(transactions.map(t => t.id === updatedTransaction.id ? updatedTransaction : t));
    setEditingTransaction(null);
    setNotification('Transaction updated successfully!');
    setTimeout(() => setNotification(''), 2000);
  };

  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(t => t.id !== id));
    setNotification('Transaction deleted successfully!');
    setTimeout(() => setNotification(''), 2000);
  };

  const clearAll = () => {
    setTransactions([]);
    setNotification('All transactions cleared!');
    setTimeout(() => setNotification(''), 2000);
  };

  const totalIncome = transactions.filter(t => t.type === 'income').reduce((sum, t) => sum + parseFloat(t.amount), 0);
  const totalExpenses = transactions.filter(t => t.type === 'expense').reduce((sum, t) => sum + parseFloat(t.amount), 0);
  const balance = totalIncome - totalExpenses;

  return (
    <div className="container">
      <h1>Expense Tracker</h1>
      <TransactionForm
        onAdd={addTransaction}
        onUpdate={updateTransaction}
        editingTransaction={editingTransaction}
        setEditingTransaction={setEditingTransaction}
      />
      <TransactionList
        transactions={transactions}
        onDelete={deleteTransaction}
        onEdit={setEditingTransaction}
      />
      <Summary totalIncome={totalIncome} totalExpenses={totalExpenses} balance={balance} />
      <div className="clear-button-group">
        <button onClick={clearAll}>Clear All</button>
      </div>
      <Notification message={notification} />
    </div>
  );
}

export default App;
