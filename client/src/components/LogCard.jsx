import { prettyDate } from '../services/logFormatter';

export default function LogCard({ log }) {
  return <article className="panel hover">
    <h3>{log.title}</h3>
    <p>{log.category} • {log.priority} • {log.status}</p>
    <p>{log.location} • {log.tenant || 'N/A'}</p>
    <p>{log.notes}</p>
    <small>{prettyDate(log.createdAt)} {log.followUp ? '• Follow-up needed' : ''}</small>
  </article>;
}
