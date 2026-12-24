import { useState } from 'react';
import { api } from '../api.js';

export default function Login({ onLogin }) {
  const [isNew, setIsNew] = useState(false);
  const [error, setError] = useState('');

  async function submit(e) {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.target));
    try {
      onLogin(await api(`/auth/${isNew ? 'register' : 'login'}`, { method: 'POST', body }));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <main className="mx-auto mt-24 max-w-sm px-4">
      <form onSubmit={submit} className="space-y-3 rounded-lg border-t-4 border-yellow-400 bg-white p-6">
        <h1 className="text-2xl font-bold">Equipment Tracker</h1>
        <input className="input" name="username" aria-label="Username" placeholder="Username" required />
        <input className="input" name="password" type="password" aria-label="Password" placeholder="Password" required />
        {error && <p role="alert" className="text-sm text-red-700">{error}</p>}
        <button className="btn w-full">{isNew ? 'Create account' : 'Log in'}</button>
        <button type="button" className="text-sm underline" onClick={() => { setIsNew(!isNew); setError(''); }}>
          {isNew ? 'I already have an account' : 'Create a new account'}
        </button>
      </form>
    </main>
  );
}
