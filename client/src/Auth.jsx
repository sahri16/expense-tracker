import { useState } from 'react';
import { api } from './api';

export default function Auth({ onLogin }) {
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [message, setMessage] = useState('');

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async e => {
    e.preventDefault(); // page reload na ho
    try {
      if (isLogin) {
        const data = await api('/auth/login', 'POST', form);
        localStorage.setItem('token', data.token);
        onLogin();
      } else {
        await api('/auth/register', 'POST', form);
        setMessage('Registered! Ab login karein');
        setIsLogin(true);
      }
    } catch (err) {
      setMessage(err.message);
    }
  };

  return (
    <form onSubmit={submit}>
      <h2>{isLogin ? 'Login' : 'Register'}</h2>
      {!isLogin && <input name="name" placeholder="Name" onChange={change} />}
      <input name="email" type="email" placeholder="Email" onChange={change} />
      <input name="password" type="password" placeholder="Password" onChange={change} />
      <button>{isLogin ? 'Login' : 'Register'}</button>
      <button type="button" onClick={() => setIsLogin(!isLogin)}>
        {isLogin ? 'Naya account' : 'Login par jayein'}
      </button>
      <p>{message}</p>
    </form>
  );
}