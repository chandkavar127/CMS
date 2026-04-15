import { useNavigate } from 'react-router-dom';
import PropTypes from 'prop-types';
import { useAuth } from '../context/AuthContext';
import InstallPwaButton from './InstallPwaButton';

export default function Topbar({ title }) {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-slate-800 bg-slate-900/75 p-4 shadow-lg">
      <div>
        <p className="text-xs uppercase tracking-[0.16em] text-slate-400">{user?.role} portal</p>
        <h2 className="text-2xl font-semibold text-white">{title}</h2>
      </div>
      <div className="flex items-center gap-2">
        <InstallPwaButton />
        <button
          onClick={handleLogout}
          className="rounded-lg bg-amber-500/20 px-3 py-2 text-sm font-semibold text-amber-200 ring-1 ring-amber-300/30 hover:bg-amber-500/30"
        >
          Logout
        </button>
      </div>
    </header>
  );
}

Topbar.propTypes = {
  title: PropTypes.string.isRequired,
};
