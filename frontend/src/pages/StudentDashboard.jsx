import {
  ArcElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
  PointElement,
  LineElement,
} from 'chart.js';
import { Doughnut, Line } from 'react-chartjs-2';
import DashboardLayout from '../components/DashboardLayout';
import Loader from '../components/Loader';
import StatCard from '../components/StatCard';
import { useFetch } from '../hooks/useFetch';

ChartJS.register(ArcElement, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend);

export default function StudentDashboard() {
  const { data: attendance, loading: attendanceLoading } = useFetch('/student/attendance');
  const { data: results, loading: resultLoading } = useFetch('/student/results');
  const { data: announcements, loading: announcementLoading } = useFetch('/student/announcements');

  const loading = attendanceLoading || resultLoading || announcementLoading;

  if (loading) {
    return (
      <DashboardLayout title="Student Dashboard">
        <Loader label="Loading your dashboard..." />
      </DashboardLayout>
    );
  }

  const averageAttendance =
    attendance.length > 0
      ? (attendance.reduce((sum, row) => sum + Number(row.percentage), 0) / attendance.length).toFixed(1)
      : '0.0';

  const averageMarks =
    results.length > 0 ? (results.reduce((sum, row) => sum + Number(row.marks), 0) / results.length).toFixed(1) : '0.0';

  const doughnutData = {
    labels: ['Attendance', 'Remaining'],
    datasets: [
      {
        data: [Number(averageAttendance), 100 - Number(averageAttendance)],
        backgroundColor: ['rgba(34,211,238,0.75)', 'rgba(51,65,85,0.6)'],
        borderWidth: 0,
      },
    ],
  };

  const lineData = {
    labels: results.map((item) => item.subject),
    datasets: [
      {
        label: 'Marks',
        data: results.map((item) => Number(item.marks)),
        borderColor: 'rgba(250,204,21,0.9)',
        backgroundColor: 'rgba(250,204,21,0.3)',
        tension: 0.35,
      },
    ],
  };

  return (
    <DashboardLayout title="Student Dashboard">
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard title="Average Attendance" value={`${averageAttendance}%`} tone="cyan" />
        <StatCard title="Average Marks" value={`${averageMarks}%`} tone="amber" />
        <StatCard title="Announcements" value={announcements.length} tone="lime" />
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
          <h3 className="mb-3 text-lg font-semibold text-white">Attendance Overview</h3>
          <div className="mx-auto max-w-[260px]">
            <Doughnut data={doughnutData} />
          </div>
        </div>

        <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
          <h3 className="mb-3 text-lg font-semibold text-white">Subject-wise Marks</h3>
          <Line data={lineData} />
        </div>
      </div>
    </DashboardLayout>
  );
}
