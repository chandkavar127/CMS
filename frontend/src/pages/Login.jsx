import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';
import { useAuth } from '../context/AuthContext';

export default function Login() {
  const location = useLocation();
  const navigate = useNavigate();
  const isRegister = location.pathname === '/register';
  const { login, register, loading } = useAuth();
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  const onChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    try {
      if (isRegister) {
        const response = await register(form);
        toast.success(response.message || 'Registration successful.');
        navigate(response.user.role === 'admin' ? '/admin' : '/student');
      } else {
        const response = await login(form.email, form.password);
        toast.success(response.message || 'Welcome back.');
        navigate(response.user.role === 'admin' ? '/admin' : '/student');
      }
    } catch (error) {
      toast.error(error.message);
    }
  };

  return (
    <div className="min-h-screen bg-ink-pattern px-4 py-10">
      <div className="mx-auto max-w-md rounded-3xl border border-slate-800 bg-slate-950/80 p-6 shadow-2xl">
        <p className="text-xs uppercase tracking-[0.2em] text-cyan-300">University Portal</p>
        <h1 className="mt-2 text-3xl font-bold text-white">
          {isRegister ? 'Create account' : 'Sign in'}
        </h1>
        <p className="mt-2 text-sm text-slate-400">
          Secure access to attendance, results, announcements, and admin operations.
        </p>

        <form className="mt-6 space-y-4" onSubmit={onSubmit}>
          {isRegister ? (
            <div>
              <label className="mb-1 block text-sm text-slate-300">Full Name</label>
              <input
                name="name"
                value={form.name}
                onChange={onChange}
                required
                className="input"
                placeholder="Aarav Sharma"
              />
            </div>
          ) : null}

          <div>
            <label className="mb-1 block text-sm text-slate-300">Email</label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={onChange}
              required
              className="input"
              placeholder="student@college.edu"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm text-slate-300">Password</label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={onChange}
              required
              className="input"
              placeholder="Enter your password"
            />
          </div>

          <button disabled={loading} className="btn-primary w-full" type="submit">
            {loading ? 'Please wait...' : isRegister ? 'Register' : 'Login'}
          </button>
        </form>

        <p className="mt-5 text-sm text-slate-400">
          {isRegister ? 'Already have an account?' : 'New student?'}{' '}
          <Link className="text-cyan-300 hover:text-cyan-200" to={isRegister ? '/login' : '/register'}>
            {isRegister ? 'Sign in' : 'Create account'}
          </Link>
        </p>
      </div>
    </div>
  );
}
