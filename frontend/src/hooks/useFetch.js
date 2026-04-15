import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import api from '../services/api';

export function useFetch(endpoint) {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;

    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await api.get(endpoint);
        if (mounted) {
          setData(response.data.data || []);
        }
      } catch (error) {
        toast.error(error.message);
      } finally {
        if (mounted) {
          setLoading(false);
        }
      }
    };

    fetchData();

    return () => {
      mounted = false;
    };
  }, [endpoint]);

  return { data, loading, setData };
}
