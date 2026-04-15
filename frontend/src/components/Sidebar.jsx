import { NavLink } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const studentLinks = [
  { name: 'Dashboard', to: '/student' },
  { name: 'Attendance', to: '/attendance' },
  { name: 'Result', to: '/result' },
  { name: 'Timetable', to: '/timetable' },
  { name: 'Announcements', to: '/announcements' },
];

const adminLinks = [{ name: 'Dashboard', to: '/admin' }];

export default function Sidebar() {
  const { user } = useAuth();
  const links = user?.role === 'admin' ? adminLinks : studentLinks;

  return (
    <aside className="glass-panel w-full rounded-2xl p-4 md:h-[calc(100vh-2rem)] md:w-72 md:sticky md:top-4">
      <h1 className="mb-1 text-xl font-bold tracking-wide text-cyan-200">Campus Pulse</h1>
      <p className="mb-5 text-xs uppercase text-slate-400">College Management</p>
      <nav className="space-y-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `block rounded-xl px-3 py-2 text-sm transition ${
                isActive
                  ? 'bg-cyan-500/20 text-cyan-100 ring-1 ring-cyan-300/40'
                  : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
              }`
            }
          >
            {link.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
