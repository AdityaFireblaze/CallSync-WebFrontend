import { useNavigate } from "react-router-dom";
import { CheckCircleIcon } from "@heroicons/react/24/outline";

const Review = () => {
  const navigate = useNavigate();

  const handleBack = () => {
    navigate("../documents");
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Submit to API here
    alert("Employee registered successfully!");
    navigate("/manage/employees");
  };

  // Mock data - in real app, this would come from context/state
  const reviewData = {
    basic: {
      firstName: "John",
      lastName: "Doe",
      email: "john.doe@company.com",
      phone: "+1 (555) 123-4567",
    },
    work: {
      department: "Sales",
      designation: "Sales Executive",
      employeeId: "EMP-001",
      joiningDate: "2025-01-15",
    },
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
        <CheckCircleIcon className="h-6 w-6 text-green-500" />
        <span className="text-green-700 dark:text-green-400 font-medium">
          Please review the details before submitting
        </span>
      </div>

      {/* Basic Details */}
      <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Basic Details
        </h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-500 dark:text-gray-400">First Name</span>
            <p className="font-medium text-gray-900 dark:text-white">{reviewData.basic.firstName}</p>
          </div>
          <div>
            <span className="text-gray-500 dark:text-gray-400">Last Name</span>
            <p className="font-medium text-gray-900 dark:text-white">{reviewData.basic.lastName}</p>
          </div>
          <div>
            <span className="text-gray-500 dark:text-gray-400">Email</span>
            <p className="font-medium text-gray-900 dark:text-white">{reviewData.basic.email}</p>
          </div>
          <div>
            <span className="text-gray-500 dark:text-gray-400">Phone</span>
            <p className="font-medium text-gray-900 dark:text-white">{reviewData.basic.phone}</p>
          </div>
        </div>
      </div>

      {/* Work Details */}
      <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Work Details
        </h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-500 dark:text-gray-400">Department</span>
            <p className="font-medium text-gray-900 dark:text-white">{reviewData.work.department}</p>
          </div>
          <div>
            <span className="text-gray-500 dark:text-gray-400">Designation</span>
            <p className="font-medium text-gray-900 dark:text-white">{reviewData.work.designation}</p>
          </div>
          <div>
            <span className="text-gray-500 dark:text-gray-400">Employee ID</span>
            <p className="font-medium text-gray-900 dark:text-white">{reviewData.work.employeeId}</p>
          </div>
          <div>
            <span className="text-gray-500 dark:text-gray-400">Joining Date</span>
            <p className="font-medium text-gray-900 dark:text-white">{reviewData.work.joiningDate}</p>
          </div>
        </div>
      </div>

      {/* Documents */}
      <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">
          Documents
        </h3>
        <div className="flex gap-4 text-sm text-gray-700 dark:text-gray-300">
          <div className="flex items-center gap-2">
            <CheckCircleIcon className="h-5 w-5 text-green-500" />
            <span>ID Proof uploaded</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircleIcon className="h-5 w-5 text-green-500" />
            <span>Photo uploaded</span>
          </div>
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
          type="button"
          onClick={handleSubmit}
          className="px-6 py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition"
        >
          Register Employee
        </button>
      </div>
    </div>
  );
};

export default Review;
