import { useState } from 'react';
import { categories, priorities, statuses } from '../services/storage';

const initial = { title:'', category:categories[0], location:'', tenant:'', priority:'Medium', status:'Open', notes:'', followUp:false };

export default function LogForm({ onSave }) {
  const [form, setForm] = useState(initial);
  const set = (k,v)=>setForm((f)=>({ ...f, [k]: v }));
  const submit=(e)=>{e.preventDefault(); onSave(form); setForm(initial);};
  return <form className="panel" onSubmit={submit}>
    <h2>New Operations Log</h2>
    <input required placeholder="Title" value={form.title} onChange={(e)=>set('title', e.target.value)} />
    <div className="grid2">
      <select value={form.category} onChange={(e)=>set('category', e.target.value)}>{categories.map(c=><option key={c}>{c}</option>)}</select>
      <input placeholder="Location" value={form.location} onChange={(e)=>set('location', e.target.value)} />
      <input placeholder="Tenant/Store" value={form.tenant} onChange={(e)=>set('tenant', e.target.value)} />
      <select value={form.priority} onChange={(e)=>set('priority', e.target.value)}>{priorities.map(p=><option key={p}>{p}</option>)}</select>
      <select value={form.status} onChange={(e)=>set('status', e.target.value)}>{statuses.map(s=><option key={s}>{s}</option>)}</select>
    </div>
    <textarea placeholder="Notes" value={form.notes} onChange={(e)=>set('notes', e.target.value)} />
    <label><input type="checkbox" checked={form.followUp} onChange={(e)=>set('followUp', e.target.checked)} /> Follow-up needed</label>
    <button className="btn primary">Save Log</button>
  </form>;
}
