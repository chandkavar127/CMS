import { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { Bar } from 'react-chartjs-2';
import {
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Legend,
  LinearScale,
  Tooltip,
} from 'chart.js';
import DashboardLayout from '../components/DashboardLayout';
import api from '../services/api';

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

const initialState = {
  student: { name: '', email: '', password: '' },
  attendance: { student_id: '', subject: '', percentage: '' },
  result: { student_id: '', subject: '', marks: '' },
  timetable: { day: '', subject: '', time: '' },
  announcement: { title: '', description: '', date: '' },
};

export default function AdminDashboard() {
  const [forms, setForms] = useState(initialState);
  const [counts, setCounts] = useState({ student: 0, attendance: 0, result: 0, timetable: 0, announcement: 0 });
  const [submitting, setSubmitting] = useState(false);

  const chartData = useMemo(
    () => ({
      labels: ['Students', 'Attendance', 'Results', 'Timetable', 'Announcements'],
      datasets: [
        {
          label: 'Records Added',
          data: [counts.student, counts.attendance, counts.result, counts.timetable, counts.announcement],
          backgroundColor: [
            'rgba(34,211,238,0.7)',
            'rgba(132,204,22,0.7)',
            'rgba(250,204,21,0.7)',
            'rgba(244,114,182,0.7)',
            'rgba(96,165,250,0.7)',
          ],
          borderRadius: 10,
        },
      ],
    }),
    [counts]
  );

  const submit = async (type, endpoint) => {
    setSubmitting(true);
    try {
      await api.post(endpoint, forms[type]);
      toast.success(`${type} submitted successfully.`);
      setCounts((prev) => ({ ...prev, [type]: prev[type] + 1 }));
      setForms((prev) => ({ ...prev, [type]: initialState[type] }));
    } catch (error) {
      toast.error(error.message);
    } finally {
      setSubmitting(false);
    }
  };

  const updateField = (type, field, value) => {
    setForms((prev) => ({
      ...prev,
      [type]: {
        ...prev[type],
        [field]: value,
      },
    }));
  };

  const renderForm = (type, endpoint, fields, title) => (
    <section className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
      <h3 className="mb-3 text-lg font-semibold text-white">{title}</h3>
      <div className="grid gap-3 md:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name} className={field.full ? 'md:col-span-2' : ''}>
            <label className="mb-1 block text-sm text-slate-300">{field.label}</label>
            {field.type === 'textarea' ? (
              <textarea
                className="input min-h-24"
                value={forms[type][field.name]}
                onChange={(event) => updateField(type, field.name, event.target.value)}
              />
            ) : (
              <input
                type={field.type || 'text'}
                className="input"
                value={forms[type][field.name]}
                onChange={(event) => updateField(type, field.name, event.target.value)}
              />
            )}
          </div>
        ))}
      </div>
      <button onClick={() => submit(type, endpoint)} disabled={submitting} className="btn-primary mt-4">
        {submitting ? 'Submitting...' : `Submit ${title}`}
      </button>
    </section>
  );

  return (
    <DashboardLayout title="Admin Dashboard">
      <div className="rounded-2xl border border-slate-800 bg-slate-900/70 p-4">
        <h3 className="mb-3 text-lg font-semibold text-white">Submission Analytics</h3>
        <Bar data={chartData} />
      </div>

      <div className="mt-6 grid gap-4">
        {renderForm('student', '/admin/student', [
          { name: 'name', label: 'Student Name' },
          { name: 'email', label: 'Email', type: 'email' },
          { name: 'password', label: 'Password', type: 'password' },
        ], 'Student')}

        {renderForm('attendance', '/admin/attendance', [
          { name: 'student_id', label: 'Student ID', type: 'number' },
          { name: 'subject', label: 'Subject' },
          { name: 'percentage', label: 'Percentage', type: 'number' },
        ], 'Attendance')}

        {renderForm('result', '/admin/result', [
          { name: 'student_id', label: 'Student ID', type: 'number' },
          { name: 'subject', label: 'Subject' },
          { name: 'marks', label: 'Marks', type: 'number' },
        ], 'Result')}

        {renderForm('timetable', '/admin/timetable', [
          { name: 'day', label: 'Day' },
          { name: 'subject', label: 'Subject' },
          { name: 'time', label: 'Time' },
        ], 'Timetable')}

        {renderForm('announcement', '/admin/announcement', [
          { name: 'title', label: 'Title' },
          { name: 'description', label: 'Description', type: 'textarea', full: true },
          { name: 'date', label: 'Date', type: 'date' },
        ], 'Announcement')}
      </div>
    </DashboardLayout>
  );
}
