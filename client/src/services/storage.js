const KEY = 'mallops_logs_v1';

export const categories = [
  'Maintenance',
  'Tenant Complaint',
  'Security Note',
  'Restroom Check',
  'Suspicious Activity',
  'Lost and Found',
  'Opening Checklist',
  'Closing Checklist',
  'General Operations',
];

export const priorities = ['Low', 'Medium', 'High', 'Urgent'];
export const statuses = ['Open', 'In Progress', 'Resolved', 'Archived'];

export function getLogs() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]');
  } catch {
    return [];
  }
}

export function saveLog(log) {
  const current = getLogs();
  const next = [{ ...log, id: crypto.randomUUID(), createdAt: new Date().toISOString() }, ...current];
  localStorage.setItem(KEY, JSON.stringify(next));
  return next;
}

export function seedIfEmpty() {
  if (getLogs().length) return;
  const seed = [
    { title: 'Restroom A1 supply refill', category: 'Restroom Check', location: 'North Wing', tenant: 'Common Area', priority: 'Medium', status: 'Open', notes: 'Paper towels low, refill requested', followUp: true, id: crypto.randomUUID(), createdAt: new Date().toISOString() },
    { title: 'HVAC noise near food court', category: 'Maintenance', location: 'Food Court', tenant: 'Facilities', priority: 'High', status: 'In Progress', notes: 'Technician dispatched', followUp: true, id: crypto.randomUUID(), createdAt: new Date(Date.now() - 3600000).toISOString() },
    { title: 'Wallet turned in', category: 'Lost and Found', location: 'Guest Services', tenant: 'Guest', priority: 'Low', status: 'Open', notes: 'Black leather wallet with ID', followUp: true, id: crypto.randomUUID(), createdAt: new Date(Date.now() - 7200000).toISOString() },
    { title: 'Closing perimeter doors verified', category: 'Closing Checklist', location: 'All exits', tenant: 'Security', priority: 'Medium', status: 'Resolved', notes: 'All doors secured at 10:05 PM', followUp: false, id: crypto.randomUUID(), createdAt: new Date(Date.now() - 14400000).toISOString() },
  ];
  localStorage.setItem(KEY, JSON.stringify(seed));
}
