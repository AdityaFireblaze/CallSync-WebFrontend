import React, { useEffect, useState } from "react";
import { useAuth } from "../../auth/AuthContext";
import * as employeesApi from "../../api/employees";

const EmployeesExample = () => {
  const { token } = useAuth();
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!token) return;
    const fetchList = async () => {
      setLoading(true);
      try {
        const data = await employeesApi.fetchEmployees(token);
        setEmployees(data?.employees || data || []);
      } catch (err) {
        alert("Failed to load employees: " + (err?.message || err));
      } finally {
        setLoading(false);
      }
    };
    fetchList();
  }, [token]);

  if (!token) return <div>Please login to manage employees.</div>;

  return (
    <div>
      <h3 className="text-lg font-semibold mb-2">Employees</h3>
      {loading ? (
        <div>Loading...</div>
      ) : (
        <ul>
          {employees.length === 0 && <li>No employees found.</li>}
          {employees.map((e) => (
            <li key={e._id || e.id}>{e.name || e.fullName || e.email}</li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default EmployeesExample;
