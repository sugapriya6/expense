import React, { useState, useEffect } from 'react';

function TransactionForm({ onAdd, onUpdate, editingTransaction, setEditingTransaction }) {
  const [formData, setFormData] = useState({
    description: '',
    amount: '',
    category: 'Housing',
    type: 'expense'
  });

  useEffect(() => {
    if (editingTransaction) {
      setFormData(editingTransaction);
    } else {
      setFormData({
        description: '',
        amount: '',
        category: 'Housing',
        type: 'expense'
      });
    }
  }, [editingTransaction]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.description || !formData.amount || parseFloat(formData.amount) <= 0) {
      alert('Please enter valid description and amount.');
      return;
    }
    if (editingTransaction) {
      onUpdate({ ...formData, id: editingTransaction.id });
    } else {
      onAdd(formData);
    }
    setFormData({
      description: '',
      amount: '',
      category: 'Housing',
      type: 'expense'
    });
  };

  const handleCancel = () => {
    setEditingTransaction(null);
    setFormData({
      description: '',
      amount: '',
      category: 'Housing',
      type: 'expense'
    });
  };

  return (
    <div className="section">
      <h2>{editingTransaction ? 'Edit Transaction' : 'Add Transaction'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="input-group">
          <label htmlFor="type">Type</label>
          <select name="type" value={formData.type} onChange={handleChange}>
            <option value="income">Income</option>
            <option value="expense">Expense</option>
          </select>
        </div>
        <div className="input-group">
          <label htmlFor="description">Description</label>
          <input
            type="text"
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="e.g. Salary"
          />
        </div>
        {formData.type === 'expense' && (
          <div className="input-group">
            <label htmlFor="category">Category</label>
            <select name="category" value={formData.category} onChange={handleChange}>
              <option value="Housing">Housing</option>
              <option value="Food">Food</option>
              <option value="Transportation">Transportation</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Others">Others</option>
            </select>
          </div>
        )}
        <div className="input-group">
          <label htmlFor="amount">Amount</label>
          <input
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
            placeholder="e.g. 100000"
            min="0"
            step="0.01"
          />
        </div>
        <div className="button-group">
          <button type="submit">{editingTransaction ? 'Update' : 'Add'} Transaction</button>
          {editingTransaction && (
            <button type="button" onClick={handleCancel}>Cancel</button>
          )}
        </div>
      </form>
    </div>
  );
}

export default TransactionForm;
