import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-ink-pattern p-4">
      <div className="rounded-2xl border border-slate-800 bg-slate-950/80 p-8 text-center">
        <h1 className="text-4xl font-bold text-cyan-200">404</h1>
        <p className="mt-2 text-slate-300">The page you requested does not exist.</p>
        <Link className="btn-primary mt-5 inline-flex" to="/login">
          Go to Login
        </Link>
      </div>
    </div>
  );
}
