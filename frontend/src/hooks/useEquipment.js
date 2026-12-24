import { useEffect, useState } from 'react';
import { io } from 'socket.io-client';
import { api } from '../api.js';

const upsert = (list, item) =>
  list.some((i) => i._id === item._id)
    ? list.map((i) => (i._id === item._id ? item : i))
    : [item, ...list];

export function useEquipment(token, onExpired) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [live, setLive] = useState(false);
  const [error, setError] = useState('');

  const request = async (path, options) => {
    try {
      setError('');
      return await api(path, { ...options, token });
    } catch (err) {
      if (err.status === 401) onExpired();
      setError(err.message);
      throw err;
    }
  };

  useEffect(() => {
    const load = () =>
      request('/equipment')
        .then(setItems)
        .catch(() => {})
        .finally(() => setLoading(false));
    const socket = io({ auth: { token } });
    load();
    // Reload on every (re)connect so missed events are recovered
    socket.on('connect', () => { setLive(true); load(); });
    socket.on('disconnect', () => setLive(false));
    socket.on('equipment:saved', (item) => setItems((list) => upsert(list, item)));
    socket.on('equipment:deleted', (id) => setItems((list) => list.filter((i) => i._id !== id)));
    return () => socket.disconnect();
  }, [token]);

  const save = async ({ _id, name, type, status }) => {
    const item = await request(_id ? `/equipment/${_id}` : '/equipment', {
      method: _id ? 'PUT' : 'POST',
      body: { name, type, status },
    });
    setItems((list) => upsert(list, item));
  };

  const remove = (id) => request(`/equipment/${id}`, { method: 'DELETE' }).catch(() => {});

  return { items, loading, live, error, save, remove };
}
