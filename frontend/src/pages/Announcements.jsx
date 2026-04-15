import DashboardLayout from '../components/DashboardLayout';
import Loader from '../components/Loader';
import { useFetch } from '../hooks/useFetch';

export default function Announcements() {
  const { data, loading } = useFetch('/student/announcements');

  return (
    <DashboardLayout title="Announcements">
      {loading ? (
        <Loader label="Loading announcements..." />
      ) : (
        <div className="space-y-3">
          {data.length === 0 ? <p className="text-slate-400">No announcements available.</p> : null}
          {data.map((item) => (
            <article key={item.id} className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
              <div className="mb-1 flex items-center justify-between gap-2">
                <h3 className="text-lg font-semibold text-cyan-200">{item.title}</h3>
                <span className="text-xs text-slate-400">{item.date}</span>
              </div>
              <p className="text-slate-200">{item.description}</p>
            </article>
          ))}
        </div>
      )}
    </DashboardLayout>
  );
}
