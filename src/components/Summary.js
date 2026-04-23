import React from 'react';

function Summary({ totalIncome, totalExpenses, balance }) {
  return (
    <div className="summary">
      <h2>Budget Summary</h2>
      <p>Total Income: <span>{totalIncome.toFixed(2)}</span></p>
      <p>Total Expenses: <span>{totalExpenses.toFixed(2)}</span></p>
      <p>Balance: <span className={balance >= 0 ? 'positive' : 'negative'}>{balance.toFixed(2)}</span></p>
    </div>
  );
}

export default Summary;
