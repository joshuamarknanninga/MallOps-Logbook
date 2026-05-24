import { useMemo, useState } from 'react';
import LogCard from '../components/LogCard';
import { categories, getLogs, priorities, statuses } from '../services/storage';

export default function Logbook() {
  const [f,setF]=useState({q:'',category:'',status:'',priority:'',tenant:'',location:'',date:''});
  const logs = getLogs();
  const filtered = useMemo(()=>logs.filter(l=>(!f.q||`${l.title} ${l.notes}`.toLowerCase().includes(f.q.toLowerCase()))&&(!f.category||l.category===f.category)&&(!f.status||l.status===f.status)&&(!f.priority||l.priority===f.priority)&&(!f.tenant||l.tenant.toLowerCase().includes(f.tenant.toLowerCase()))&&(!f.location||l.location.toLowerCase().includes(f.location.toLowerCase()))&&(!f.date||l.createdAt.slice(0,10)===f.date)),[logs,f]);
  const i=(k,p)=><input placeholder={p} value={f[k]} onChange={e=>setF({...f,[k]:e.target.value})}/>;
  return <main className="page"><section className="panel"><h1>Logbook</h1><div className="grid2">{i('q','Search title/notes')}<select value={f.category} onChange={e=>setF({...f,category:e.target.value})}><option value="">All Categories</option>{categories.map(c=><option key={c}>{c}</option>)}</select><select value={f.status} onChange={e=>setF({...f,status:e.target.value})}><option value="">All Status</option>{statuses.map(s=><option key={s}>{s}</option>)}</select><select value={f.priority} onChange={e=>setF({...f,priority:e.target.value})}><option value="">All Priority</option>{priorities.map(p=><option key={p}>{p}</option>)}</select>{i('tenant','Filter tenant/store')}{i('location','Filter location')}<input type="date" value={f.date} onChange={e=>setF({...f,date:e.target.value})} /></div></section>
  <section className="feature-grid">{filtered.map(l=><LogCard key={l.id} log={l} />)}</section></main>;
}
