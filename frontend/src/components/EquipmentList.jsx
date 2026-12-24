import { STATUSES, STATUS_STYLES } from '../constants.js';

export default function EquipmentList({ items, onEdit, onDelete, onStatus }) {
  if (!items.length) return <p className="py-8 text-center">No equipment to show. Add an item above.</p>;

  return (
    <ul className="divide-y divide-slate-200 rounded-lg bg-white">
      {items.map((item) => (
        <li key={item._id} className="flex flex-wrap items-center gap-3 p-4">
          <div className="min-w-40 flex-1 break-words">
            <p className="font-semibold">{item.name}</p>
            <p className="text-sm text-slate-600">{item.type}</p>
          </div>
          <select
            aria-label={`Status of ${item.name}`}
            value={item.status}
            onChange={(e) => onStatus({ ...item, status: e.target.value })}
            className={`rounded px-2 py-1 text-sm font-medium ${STATUS_STYLES[item.status]}`}
          >
            {STATUSES.map((s) => <option key={s}>{s}</option>)}
          </select>
          <button onClick={() => onEdit(item)} className="underline">Edit</button>
          <button onClick={() => onDelete(item)} className="text-red-700 underline">Delete</button>
        </li>
      ))}
    </ul>
  );
}
