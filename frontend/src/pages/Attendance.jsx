import DashboardLayout from '../components/DashboardLayout';
import DataTable from '../components/DataTable';
import Loader from '../components/Loader';
import { useFetch } from '../hooks/useFetch';

const columns = [
  { key: 'subject', label: 'Subject' },
  { key: 'percentage', label: 'Attendance %' },
];

export default function Attendance() {
  const { data, loading } = useFetch('/student/attendance');

  return (
    <DashboardLayout title="Attendance">
      {loading ? <Loader label="Loading attendance..." /> : <DataTable columns={columns} rows={data} />}
    </DashboardLayout>
  );
}
