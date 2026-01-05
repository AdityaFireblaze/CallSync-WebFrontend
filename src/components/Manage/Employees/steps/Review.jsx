import { useNavigate } from "react-router-dom";
import { CheckCircleIcon } from "@heroicons/react/24/outline";
import { useRegisterEmployee } from "../RegisterEmployeeContext";

const Review = () => {
  const navigate = useNavigate();
  const { basic, work, documents, completeRegistrationRequest, documentsUploaded, registrationCompleted, loading } = useRegisterEmployee();

  const handleBack = () => {
    navigate("../documents");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (!documentsUploaded) {
        alert("Please upload documents before completing registration");
        return;
      }
      const res = await completeRegistrationRequest();
      if (res) {
        // prefer server response to confirm registrationCompleted
        const confirmed = Boolean(res?.employee?.registrationCompleted || res?.registrationCompleted || registrationCompleted);
        if (!confirmed) {
          alert("Registration not confirmed by server");
          return;
        }
        alert("Employee registered successfully!");
        navigate("/manage/employees");
      }
    } catch (err) {
      alert("Register failed: " + (err?.message || err));
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
        <CheckCircleIcon className="h-6 w-6 text-green-500" />
        <span className="text-green-700 dark:text-green-400 font-medium">Please review the details before submitting</span>
      </div>

      {/* Basic Details */}
      <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Basic Details</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-500 dark:text-gray-400">First Name</span>
            <p className="font-medium text-gray-900 dark:text-white">{basic.firstName}</p>
          </div>
          <div>
            <span className="text-gray-500 dark:text-gray-400">Last Name</span>
            <p className="font-medium text-gray-900 dark:text-white">{basic.lastName}</p>
          </div>
          <div>
            <span className="text-gray-500 dark:text-gray-400">Email</span>
            <p className="font-medium text-gray-900 dark:text-white">{basic.email}</p>
          </div>
          <div>
            <span className="text-gray-500 dark:text-gray-400">Phone</span>
            <p className="font-medium text-gray-900 dark:text-white">{basic.phone}</p>
          </div>
        </div>
      </div>

      {/* Work Details */}
      <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Work Details</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-500 dark:text-gray-400">Department</span>
            <p className="font-medium text-gray-900 dark:text-white">{work.department}</p>
          </div>
          <div>
            <span className="text-gray-500 dark:text-gray-400">Designation</span>
            <p className="font-medium text-gray-900 dark:text-white">{work.designation}</p>
          </div>
          <div>
            <span className="text-gray-500 dark:text-gray-400">Employee ID</span>
            <p className="font-medium text-gray-900 dark:text-white">{work.employeeId}</p>
          </div>
          <div>
            <span className="text-gray-500 dark:text-gray-400">Joining Date</span>
            <p className="font-medium text-gray-900 dark:text-white">{work.joiningDate}</p>
          </div>
        </div>
      </div>

      {/* Documents */}
      <div className="border border-gray-200 dark:border-gray-700 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Documents</h3>
        <div className="flex gap-4 text-sm text-gray-700 dark:text-gray-300">
          <div className="flex items-center gap-2">
            <CheckCircleIcon className="h-5 w-5 text-green-500" />
            <span>{documents.idProof ? "ID Proof uploaded" : "ID Proof not uploaded"}</span>
          </div>
          <div className="flex items-center gap-2">
            <CheckCircleIcon className="h-5 w-5 text-green-500" />
            <span>{documents.photo ? "Photo uploaded" : "Photo not uploaded"}</span>
          </div>
        </div>
      </div>

      <div className="flex justify-between pt-4">
        <button type="button" onClick={handleBack} className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition">Back</button>
        <button type="button" onClick={handleSubmit} disabled={loading || !documentsUploaded} className="px-6 py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition">{loading ? "Registering..." : "Register Employee"}</button>
      </div>
    </div>
  );
};

export default Review;
