export default function StatCard({ title, value, tone = 'cyan' }) {
  const toneMap = {
    cyan: 'from-cyan-500/20 to-cyan-700/10 text-cyan-100 ring-cyan-300/30',
    lime: 'from-lime-500/20 to-lime-700/10 text-lime-100 ring-lime-300/30',
    amber: 'from-amber-500/20 to-amber-700/10 text-amber-100 ring-amber-300/30',
  };

  return (
    <div
      className={`rounded-2xl bg-gradient-to-br p-4 ring-1 shadow ${toneMap[tone] || toneMap.cyan}`}
    >
      <p className="text-xs uppercase tracking-widest opacity-80">{title}</p>
      <p className="mt-2 text-3xl font-semibold">{value}</p>
    </div>
  );
}
