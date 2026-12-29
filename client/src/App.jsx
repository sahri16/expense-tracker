import { useState } from 'react';
import Auth from './Auth';
import Expenses from './Expenses';

export default function App() {
  const [loggedIn, setLoggedIn] = useState(!!localStorage.getItem('token'));

  if (!loggedIn) return <Auth onLogin={() => setLoggedIn(true)} />;

  const logout = () => {
    localStorage.removeItem('token');
    setLoggedIn(false);
  };

  return (
    <div>
      <h2>Login ho gaya ✅</h2>
      <button onClick={logout}>Logout</button>

      <h2>Expense Tracker</h2>
<Expenses />
    </div>
  );
}