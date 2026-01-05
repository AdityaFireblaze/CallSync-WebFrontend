const UsersTableRow = ({ user, index, onDelete, onEdit, onRestore, onPermanentDelete, showTrashed }) => {
  const handleResendMail = (e) => {
    e.stopPropagation();
    alert("Verification email sent to " + user.email);
  };

  const handleEdit = () => {
    if (onEdit) {
      onEdit(user);
    } else {
      alert(`Edit user: ${user.name}`);
    }
  };

  const handleDelete = () => {
    if (window.confirm(`Are you sure you want to move ${user.name} to trash?`)) {
      onDelete(user.id);
    }
  };

  const handleRestore = () => {
    onRestore(user.id);
  };

  const handlePermanentDelete = () => {
    onPermanentDelete(user.id);
  };

  return (
    <tr className={`hover:bg-gray-50 dark:hover:bg-gray-700/50 transition-colors ${user.isTrashed ? 'opacity-60' : ''}`}>
      <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">
        {index + 1}
      </td>
      <td className="px-6 py-4 text-sm font-medium text-gray-900 dark:text-white">
        {user.name}
        {user.isTrashed && (
          <span className="ml-2 px-2 py-0.5 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-300 text-xs rounded">
            Trashed
          </span>
        )}
      </td>
      <td className="px-6 py-4">
        <div className="text-sm text-gray-900 dark:text-white">
          {user.email}
        </div>
        {!user.verified && !user.isTrashed && (
          <div className="flex items-center gap-2 mt-1">
            <span className="text-xs text-red-500">Verification pending</span>
            <button
              onClick={handleResendMail}
              className="text-xs text-orange-500 hover:text-orange-600 underline font-medium"
            >
              Re-send Mail
            </button>
          </div>
        )}
      </td>
      <td className="px-6 py-4 text-sm text-gray-900 dark:text-white">
        {user.phone}
      </td>
      <td className="px-6 py-4">
        {showTrashed ? (
          <div className="flex items-center gap-2">
            <button
              onClick={handleRestore}
              className="p-2 text-green-600 hover:text-green-700 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-lg transition-colors"
              title="Restore user"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </button>
            <button
              onClick={handlePermanentDelete}
              className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
              title="Delete permanently"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-2">
            <button
              onClick={handleEdit}
              className="p-2 text-blue-600 hover:text-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors"
              title="Edit user"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
              </svg>
            </button>
            <button
              onClick={handleDelete}
              className="p-2 text-red-600 hover:text-red-700 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
              title="Move to trash"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
            </button>
          </div>
        )}
      </td>
    </tr>
  );
};

export default UsersTableRow;
