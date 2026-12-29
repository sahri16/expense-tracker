import { useState, useEffect } from 'react';
import { api } from './api';

const empty = { title: '', amount: '', category: '' };

export default function Expenses() {
  const [list, setList] = useState([]);
  const [form, setForm] = useState(empty);
  const [editId, setEditId] = useState(null);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('All');

  // screen khulte hi data lao
  useEffect(() => {
    api('/expenses').then(setList).catch(err => setError(err.message));
  }, []);

  const change = e => setForm({ ...form, [e.target.name]: e.target.value });

  const save = async e => {
    e.preventDefault();
    try {
      if (editId) {
        const updated = await api(`/expenses/${editId}`, 'PUT', form);
        setList(list.map(x => (x._id === editId ? updated : x)));
      } else {
        const created = await api('/expenses', 'POST', form);
        setList([...list, created]);
      }
      setForm(empty);
      setEditId(null);
      setError('');
    } catch (err) {
      setError(err.message);
    }
  };

  const startEdit = x => {
    setEditId(x._id);
    setForm({ title: x.title, amount: x.amount, category: x.category });
  };

  const remove = async id => {
    try {
      await api(`/expenses/${id}`, 'DELETE');
      setList(list.filter(x => x._id !== id));
    } catch (err) {
      setError(err.message);
    }
  };

 const categories = ['All', ...new Set(list.map(x => x.category))];
const selected = categories.includes(filter) ? filter : 'All';
const shown = selected === 'All' ? list : list.filter(x => x.category === selected);
const total = shown.reduce((sum, x) => sum + x.amount, 0);

const now = new Date();
const monthTotal = list
  .filter(x => {
    const d = new Date(x.date);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  })
  .reduce((sum, x) => sum + x.amount, 0);

  return (
    <div>
      <form onSubmit={save}>
        <input name="title" placeholder="Title" value={form.title} onChange={change} required />
        <input name="amount" type="number" min="0" placeholder="Amount" value={form.amount} onChange={change} required />
        <input name="category" placeholder="Category" value={form.category} onChange={change} />
        <button>{editId ? 'Update' : 'Add'}</button>
      </form>

      <p>{error}</p>
      <select value={selected} onChange={e => setFilter(e.target.value)}>
  {categories.map(c => <option key={c}>{c}</option>)}
</select>
<h3>Total: Rs {total}</h3>
<p>Is mahine: Rs {monthTotal}</p>

      <ul>
        {shown.map(x => (
          <li key={x._id}>
            {x.title} - Rs {x.amount} ({x.category})
            <button onClick={() => startEdit(x)}>Edit</button>
            <button onClick={() => remove(x._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}