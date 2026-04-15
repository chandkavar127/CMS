import DashboardLayout from '../components/DashboardLayout';
import DataTable from '../components/DataTable';
import Loader from '../components/Loader';
import { useFetch } from '../hooks/useFetch';

const columns = [
  { key: 'day', label: 'Day' },
  { key: 'subject', label: 'Subject' },
  { key: 'time', label: 'Time' },
];

export default function Timetable() {
  const { data, loading } = useFetch('/student/timetable');

  return (
    <DashboardLayout title="Timetable">
      {loading ? <Loader label="Loading timetable..." /> : <DataTable columns={columns} rows={data} />}
    </DashboardLayout>
  );
}
