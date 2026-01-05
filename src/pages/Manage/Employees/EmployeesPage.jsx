import { useEffect, useState } from "react";
import EmployeesEmptyState from "./EmployeesEmptyState";
import { listEmployees } from '../../../api/employees';

const EmployeesPage = () => {
  const [employees, setEmployees] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    let mounted = true;
    listEmployees()
      .then((data) => mounted && setEmployees(data))
      .catch((err) => mounted && setError(err.message));
    return () => (mounted = false);
  }, []);

  if (error) return <div className="text-red-500">Error: {error}</div>;
  if (employees === null) return <div>Loading...</div>;
  if (employees.length === 0) return <EmployeesEmptyState />;

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4">Employees</h2>
      <div className="space-y-2">
        {employees.map((e) => (
          <div key={e._id} className="p-3 bg-white dark:bg-gray-800 rounded shadow-sm">
            <div className="font-medium">{e.name}</div>
            <div className="text-sm text-gray-500">{e.email || '—'} • {e.phone || '—'}</div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default EmployeesPage;

