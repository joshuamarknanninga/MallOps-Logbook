import { NavLink } from 'react-router-dom';

const links = ['/', '/new-log', '/logbook', '/checklists', '/lost-and-found', '/pricing', '/settings'];
const labels = ['Dashboard', 'New Log', 'Logbook', 'Checklists', 'Lost and Found', 'Pricing', 'Settings'];

export default function Navbar() {
  return (
    <header className="nav-wrap">
      <div className="brand">MallOps Logbook</div>
      <nav>
        {links.map((to, i) => (
          <NavLink key={to} to={to} end={to === '/'} className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
            {labels[i]}
          </NavLink>
        ))}
      </nav>
    </header>
  );
}
