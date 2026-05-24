import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import NewLog from './pages/NewLog';
import Logbook from './pages/Logbook';
import Checklists from './pages/Checklists';
import LostAndFound from './pages/LostAndFound';
import Pricing from './pages/Pricing';
import Settings from './pages/Settings';

export default function App(){return <BrowserRouter><Navbar /><Routes><Route path='/' element={<Dashboard />} /><Route path='/new-log' element={<NewLog />} /><Route path='/logbook' element={<Logbook />} /><Route path='/checklists' element={<Checklists />} /><Route path='/lost-and-found' element={<LostAndFound />} /><Route path='/pricing' element={<Pricing />} /><Route path='/settings' element={<Settings />} /></Routes></BrowserRouter>}
