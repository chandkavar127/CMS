import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function DashboardLayout({ title, children }) {
  return (
    <div className="min-h-screen bg-ink-pattern p-4 md:p-6">
      <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-[280px_1fr]">
        <Sidebar />
        <main className="rounded-2xl bg-slate-950/75 p-4 ring-1 ring-slate-800 md:p-6">
          <Topbar title={title} />
          {children}
        </main>
      </div>
    </div>
  );
}
