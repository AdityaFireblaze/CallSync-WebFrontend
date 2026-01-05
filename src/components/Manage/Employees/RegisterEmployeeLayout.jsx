import { NavLink, Outlet } from "react-router-dom";
import { RegisterEmployeeProvider } from "./RegisterEmployeeContext";

const steps = [
  { label: "Basic Details", path: "basic" },
  { label: "Work Details", path: "work" },
  { label: "Documents", path: "documents" },
  { label: "Review", path: "review" },
];

const RegisterEmployeeLayout = () => {
  return (
    <RegisterEmployeeProvider>
    <div>
      <h1 className="text-xl font-semibold mb-6 text-gray-900 dark:text-white">Register Employee</h1>

      {/* Stepper */}
      <div className="flex gap-3 mb-8">
        {steps.map((step) => (
          <NavLink
            key={step.path}
            to={step.path}
            className={({ isActive }) =>
              `px-4 py-2 rounded-full text-sm font-medium transition
              ${
                isActive
                  ? "bg-blue-500 text-white"
                  : "bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-300"
              }`
            }
          >
            {step.label}
          </NavLink>
        ))}
      </div>

      <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-sm">
        <Outlet />
      </div>
    </div>
    </RegisterEmployeeProvider>
  );
};

export default RegisterEmployeeLayout;
