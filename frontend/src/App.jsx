import { useState } from 'react';
import Login from './components/Login.jsx';
import EquipmentForm from './components/EquipmentForm.jsx';
import EquipmentList from './components/EquipmentList.jsx';
import { useEquipment } from './hooks/useEquipment.js';
import { STATUSES } from './constants.js';

function Dashboard({ user, onLogout }) {
  const { items, loading, live, error, save, remove } = useEquipment(user.token, onLogout);
  const [editing, setEditing] = useState(null);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');

  const visible = items.filter(
    (i) =>
      (!status || i.status === status) &&
      `${i.name} ${i.type}`.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <header className="flex flex-wrap items-center justify-between gap-2 bg-slate-900 px-4 py-3 text-white">
        <h1 className="text-xl font-bold">Equipment Tracker</h1>
        <div className="flex items-center gap-4 text-sm">
          <span role="status" className={live ? 'text-green-300' : 'text-amber-300'}>
            {live ? 'Live' : 'Reconnecting…'}
          </span>
          <span>{user.username}</span>
          <button onClick={onLogout} className="underline">Log out</button>
        </div>
      </header>
      <main className="mx-auto max-w-4xl space-y-4 p-4">
        <EquipmentForm key={editing?._id ?? 'new'} item={editing} onSave={save} onCancel={() => setEditing(null)} />
        {error && <p role="alert" className="text-red-700">{error}</p>}
        <div className="flex gap-2">
          <input className="input" aria-label="Search" placeholder="Search name or type" value={search} onChange={(e) => setSearch(e.target.value)} />
          <select className="input max-w-44" aria-label="Filter by status" value={status} onChange={(e) => setStatus(e.target.value)}>
            <option value="">All statuses</option>
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </div>
        {loading ? <p>Loading equipment…</p> : (
          <EquipmentList
            items={visible}
            onEdit={setEditing}
            onStatus={(item) => save(item).catch(() => {})}
            onDelete={(item) => window.confirm(`Delete ${item.name}?`) && remove(item._id)}
          />
        )}
      </main>
    </>
  );
}

export default function App() {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('user')));

  function login(session) {
    localStorage.setItem('user', JSON.stringify(session));
    setUser(session);
  }
  function logout() {
    localStorage.removeItem('user');
    setUser(null);
  }

  return user ? <Dashboard user={user} onLogout={logout} /> : <Login onLogin={login} />;
}
