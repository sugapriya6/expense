import React from 'react';

function TransactionList({ transactions, onDelete, onEdit }) {
  return (
    <div className="table-container">
      <h2>Transaction History</h2>
      <table>
        <thead>
          <tr>
            <th>Description</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Type</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {transactions.map((transaction) => (
            <tr key={transaction.id}>
              <td>{transaction.description}</td>
              <td>{transaction.category}</td>
              <td>{parseFloat(transaction.amount).toFixed(2)}</td>
              <td>{transaction.type}</td>
              <td>
                <button onClick={() => onEdit(transaction)}>
                  <i className="fas fa-edit"></i>
                </button>
                <button onClick={() => onDelete(transaction.id)}>
                  <i className="fas fa-trash"></i>
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionList;
