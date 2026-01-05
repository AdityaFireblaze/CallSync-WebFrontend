import { useNavigate } from "react-router-dom";
import { useRegisterEmployee } from "../RegisterEmployeeContext";

const WorkDetails = () => {
  const navigate = useNavigate();
  const { work, updateWork } = useRegisterEmployee();

  const handleChange = (e) => {
    const { name, value } = e.target;
    updateWork({ [name]: value });
  };

  const handleNext = (e) => {
    e.preventDefault();
    if (!work.department || !work.department.trim()) {
      alert("Department is required");
      return;
    }
    navigate("../documents");
  };

  const handleBack = () => {
    navigate("../basic");
  };

  return (
    <form onSubmit={handleNext} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Department
          </label>
            <select
            name="department"
            value={work.department}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition"
            required
          >
            <option value="">Select Department</option>
            <option value="sales">Sales</option>
            <option value="support">Customer Support</option>
            <option value="marketing">Marketing</option>
            <option value="engineering">Engineering</option>
            <option value="hr">Human Resources</option>
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Designation
          </label>
            <input
            type="text"
            name="designation"
            value={work.designation}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition"
            placeholder="e.g., Sales Executive"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Employee ID
          </label>
            <input
            type="text"
            name="employeeId"
            value={work.employeeId}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition"
            placeholder="EMP-001"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
            Joining Date
          </label>
            <input
            type="date"
            name="joiningDate"
            value={work.joiningDate}
            onChange={handleChange}
            className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-700 text-gray-900 dark:text-white rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 outline-none transition"
            required
          />
        </div>
      </div>

      <div className="flex justify-between pt-4">
        <button
          type="button"
          onClick={handleBack}
          className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition"
        >
          Back
        </button>
        <button
          type="submit"
          className="px-6 py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition"
        >
          Next: Documents
        </button>
      </div>
    </form>
  );
};

export default WorkDetails;
