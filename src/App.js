import React, { useState } from 'react';
import './App.css';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [title, setTitle] = useState('');
  const [amount, setAmount] = useState('');

  const handleAddExpense = (e) => {
    e.preventDefault();
    if (!title || !amount) return;

    const newExpense = {
      id: Date.now(),
      title,
      amount: parseFloat(amount)
    };

    setExpenses([...expenses, newExpense]);
    setTitle('');
    setAmount('');
  };

  const handleDelete = (id) => {
    setExpenses(expenses.filter(exp => exp.id !== id));
  };

  return (
    <div className="container">
      <h1>💰 Expense Tracker</h1>

      <form onSubmit={handleAddExpense} className="form">
        <input
          type="text"
          placeholder="Expense Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          type="number"
          placeholder="Amount ₹"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />
        <button type="submit">Add</button>
      </form>

      <div className="expenses">
        {expenses.length === 0 ? (
          <p>No expenses yet.</p>
        ) : (
          expenses.map((exp) => (
            <div key={exp.id} className="expense">
              <span>{exp.title}</span>
              <span>₹{exp.amount}</span>
              <button onClick={() => handleDelete(exp.id)}>❌</button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
