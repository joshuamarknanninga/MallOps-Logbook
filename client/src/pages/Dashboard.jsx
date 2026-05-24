import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import StatCard from '../components/StatCard';
import LogForm from '../components/LogForm';
import LogCard from '../components/LogCard';
import { getLogs, saveLog, seedIfEmpty } from '../services/storage';

export default function Dashboard() {
  const [logs, setLogs] = useState([]);
  useEffect(() => { seedIfEmpty(); setLogs(getLogs()); }, []);
  const add = (payload) => setLogs(saveLog(payload));
  const preview = (cat) => logs.find((l) => l.category === cat);
  return <main className="page"><section className="hero"><p className="eyebrow">MallOps Logbook</p><h1>Run the mall from one clean operations log</h1><p className="hero-text">Command-center visibility for daily operations, security, and tenant support.</p><div className="hero-actions"><Link to="/pricing" className="btn primary">See Bundle Plans</Link><Link to="/logbook" className="btn secondary">Open Logbook</Link></div></section>
  <section className="stats-grid">{[['Total Logs', logs.length],['Open', logs.filter(l=>l.status==='Open').length],['Urgent', logs.filter(l=>l.priority==='Urgent').length],['Follow-ups', logs.filter(l=>l.followUp).length]].map(([l,v])=><StatCard key={l} label={l} value={v} />)}</section>
  <LogForm onSave={add} />
  <section className="feature-grid">{['Restroom Check','Maintenance','Lost and Found','Closing Checklist'].map((c)=><LogCard key={c} log={preview(c) || {title:`No ${c} yet`, category:c, priority:'-', status:'-', location:'-', tenant:'-', notes:'Create one now from New Log.', createdAt:new Date().toISOString(), followUp:false}} />)}</section>
  <section className="bundle-card"><p className="eyebrow">Combo Offer</p><h2>MallOps + GuardWrite AI Bundle</h2><p>Unify operations logs with formal security incident reporting workflows.</p><Link to="/pricing" className="btn primary">View $129 Bundle</Link></section>
  </main>;
}
