import { useState } from 'react';
import { STATUSES } from '../constants.js';

const EMPTY = { name: '', type: '', status: STATUSES[0] };

export default function EquipmentForm({ item, onSave, onCancel }) {
  const [form, setForm] = useState(item ?? EMPTY);
  const [busy, setBusy] = useState(false);
  const field = (key) => ({
    className: 'input',
    'aria-label': key,
    value: form[key],
    onChange: (e) => setForm({ ...form, [key]: e.target.value }),
  });

  async function submit(e) {
    e.preventDefault();
    setBusy(true);
    try {
      await onSave(form);
      setForm(EMPTY);
      onCancel();
    } catch {
      // The error is shown by the parent; keep the typed values
    } finally {
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-2 rounded-lg bg-white p-4 sm:grid-cols-[2fr_1fr_1fr_auto]">
      <input {...field('name')} placeholder="Name (e.g. ROV thruster)" maxLength={80} required />
      <input {...field('type')} placeholder="Type (e.g. Motor)" maxLength={40} required />
      <select {...field('status')}>
        {STATUSES.map((s) => <option key={s}>{s}</option>)}
      </select>
      <div className="flex gap-2">
        <button className="btn" disabled={busy}>{item ? 'Save changes' : 'Add item'}</button>
        {item && <button type="button" onClick={onCancel} className="underline">Cancel</button>}
      </div>
    </form>
  );
}
