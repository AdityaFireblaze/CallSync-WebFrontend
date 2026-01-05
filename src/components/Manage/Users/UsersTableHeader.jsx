const UsersTableHeader = ({ showTrashed, setShowTrashed, showCount, setShowCount }) => {
  return (
    <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="showTrashed"
          checked={showTrashed}
          onChange={(e) => setShowTrashed(e.target.checked)}
          className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
        />
        <label
          htmlFor="showTrashed"
          className="text-sm font-medium text-gray-700 dark:text-gray-300 cursor-pointer"
        >
          Show Trashed Users
        </label>
      </div>
      
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Show</span>
        <select
          value={showCount}
          onChange={(e) => setShowCount(Number(e.target.value))}
          className="px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
        >
          <option value={10}>10</option>
          <option value={25}>25</option>
          <option value={50}>50</option>
          <option value={100}>100</option>
        </select>
      </div>
    </div>
  );
};

export default UsersTableHeader;
