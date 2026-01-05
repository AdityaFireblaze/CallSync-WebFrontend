import EmployeesEmptyState from "./EmployeesEmptyState";

const EmployeesPage = () => {
  const employees = []; // later from API

  if (employees.length === 0) {
    return <EmployeesEmptyState />;
  }

  return <div>Employees Table</div>;
};

export default EmployeesPage;

