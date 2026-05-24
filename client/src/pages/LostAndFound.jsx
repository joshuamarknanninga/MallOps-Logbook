import { getLogs } from '../services/storage';
import LogCard from '../components/LogCard';
export default function LostAndFound(){const items=getLogs().filter(l=>l.category==='Lost and Found'); return <main className='page'><h1>Lost and Found</h1><section className='feature-grid'>{items.map(i=><LogCard key={i.id} log={i} />)}</section></main>}
