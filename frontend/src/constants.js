// Keep in sync with backend/src/models/Equipment.js
export const STATUS_STYLES = {
  Available: 'bg-green-100 text-green-900',
  'In use': 'bg-blue-100 text-blue-900',
  Maintenance: 'bg-amber-100 text-amber-900',
  Retired: 'bg-slate-200 text-slate-700',
};
export const STATUSES = Object.keys(STATUS_STYLES);
