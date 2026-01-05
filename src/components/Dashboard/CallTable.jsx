import { PlayIcon } from "@heroicons/react/24/solid";
import { PhoneIcon, PhoneArrowUpRightIcon, PhoneXMarkIcon } from "@heroicons/react/24/outline";

const CallTable = ({ calls, onPlayAudio }) => {
  const getStatusIcon = (type, status) => {
    if (status === "Missed") {
      return <PhoneXMarkIcon className="size-5 text-red-500" />;
    }
    return type === "Incoming" 
      ? <PhoneIcon className="size-5 text-green-500" />
      : <PhoneArrowUpRightIcon className="size-5 text-orange-500" />;
  };

  const getStatusColor = (status) => {
    switch(status) {
      case "Completed": return "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400";
      case "Missed": return "bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400";
      default: return "bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-400";
    }
  };

  return (
    <div className="overflow-x-auto rounded-lg border border-gray-200 dark:border-gray-700">
      <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
        <thead className="bg-gray-50 dark:bg-gray-800/50">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Contact
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Date & Time
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Duration
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Type
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Status
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white dark:bg-gray-800 divide-y divide-gray-200 dark:divide-gray-700">
          {calls.map((call) => (
            <tr key={call.id} className="hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center">
                  <div className="shrink-0 size-10 rounded-full bg-linear-to-br from-blue-400 to-purple-500 flex items-center justify-center text-white font-medium">
                    {call.name.charAt(0)}
                  </div>
                  <div className="ml-4">
                    <div className="text-sm font-medium text-gray-900 dark:text-white">
                      {call.name}
                    </div>
                    <div className="text-sm text-gray-500 dark:text-gray-400">
                      {call.callerId}
                    </div>
                  </div>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm text-gray-900 dark:text-white">{call.date}</div>
                <div className="text-sm text-gray-500 dark:text-gray-400">{call.time}</div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="text-sm font-medium text-gray-900 dark:text-white">
                  {call.duration}
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <div className="flex items-center gap-2">
                  {getStatusIcon(call.type, call.status)}
                  <span className="text-sm text-gray-900 dark:text-white">{call.type}</span>
                </div>
              </td>
              <td className="px-6 py-4 whitespace-nowrap">
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(call.status)}`}>
                  {call.status}
                </span>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                <button
                  onClick={() => onPlayAudio(call)}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
                >
                  <PlayIcon className="size-4" />
                  Play
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      
      {calls.length === 0 && (
        <div className="text-center py-12">
          <div className="text-gray-400 dark:text-gray-500 mb-2">No calls found</div>
          <p className="text-sm text-gray-500 dark:text-gray-400">Try adjusting your search term</p>
        </div>
      )}
    </div>
  );
};

export default CallTable;