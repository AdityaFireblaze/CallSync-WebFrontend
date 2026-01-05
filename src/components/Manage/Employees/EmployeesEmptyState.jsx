import { Link } from "react-router-dom";
import { UsersIcon, DevicePhoneMobileIcon, ShareIcon } from "@heroicons/react/24/outline";

const EmployeesEmptyState = () => {
  // Generate a random device code (in real app, this would come from API)
  const deviceCode = "1234567";

  const handleShareCode = () => {
    navigator.clipboard.writeText(deviceCode);
    alert("Device code copied to clipboard!");
  };

  return (
    <div className="flex flex-col lg:flex-row gap-6">
      {/* Left Card - Empty State */}
      <div className="flex-1 bg-white dark:bg-gray-800 rounded-2xl p-8 lg:p-12 shadow-lg border border-gray-100 dark:border-gray-700">
        <div className="flex flex-col sm:flex-row items-start gap-6">
          {/* Icon */}
          <div className="shrink-0 w-20 h-20 bg-gradient-to-br from-blue-100 to-blue-50 dark:from-blue-900/30 dark:to-blue-800/20 rounded-2xl flex items-center justify-center">
            <UsersIcon className="w-10 h-10 text-blue-600 dark:text-blue-500" />
          </div>

          {/* Content */}
          <div className="flex-1">
            <h2 className="text-2xl lg:text-3xl font-bold mb-3 text-gray-900 dark:text-white">
              No employees registered yet!
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-3 text-base">
              Register employees to view call activity and analytics data.
            </p>
            <p className="text-gray-500 dark:text-gray-400 mb-8 text-sm leading-relaxed">
              You're just steps away from tracking performance metrics and gaining valuable insights into employee productivity.
            </p>

            <Link
              to="register/basic"
              className="inline-flex items-center justify-center px-8 py-3.5 bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-600 hover:shadow-lg transform hover:scale-105 transition-all duration-200"
            >
              Register Employee Now!
            </Link>
          </div>
        </div>
      </div>

      {/* Right Card - Device Connect Code */}
      <div className="w-full lg:w-96 bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-lg border border-gray-100 dark:border-gray-700">
        <div className="flex flex-col items-center text-center">
          {/* Device Icon */}
          <div className="w-20 h-20 bg-gradient-to-br from-gray-100 to-gray-50 dark:from-gray-700 dark:to-gray-600 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
            <DevicePhoneMobileIcon className="w-10 h-10 text-gray-700 dark:text-gray-200" />
          </div>

          <p className="text-gray-600 dark:text-gray-300 font-semibold mb-3 text-base">
            Your device connect code is
          </p>
          <p className="text-3xl font-black text-blue-500 dark:text-blue-400 mb-8 tracking-wide">
            {deviceCode}
          </p>

          <button
            onClick={handleShareCode}
            className="inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-blue-500 text-white rounded-xl font-semibold hover:bg-blue-600 hover:shadow-lg transform hover:scale-105 transition-all duration-200 w-full"
          >
            <ShareIcon className="w-5 h-5" />
            Share code
          </button>
        </div>
      </div>
    </div>
  );
};

export default EmployeesEmptyState;
