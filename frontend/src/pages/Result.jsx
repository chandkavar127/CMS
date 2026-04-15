import DashboardLayout from '../components/DashboardLayout';
import DataTable from '../components/DataTable';
import Loader from '../components/Loader';
import { useFetch } from '../hooks/useFetch';

const columns = [
  { key: 'subject', label: 'Subject' },
  { key: 'marks', label: 'Marks' },
];

export default function Result() {
  const { data, loading } = useFetch('/student/results');

  return (
    <DashboardLayout title="Result">
      {loading ? <Loader label="Loading results..." /> : <DataTable columns={columns} rows={data} />}
    </DashboardLayout>
  );
}
