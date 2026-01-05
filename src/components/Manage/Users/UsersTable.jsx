import { useState, useMemo } from "react";
import UsersTableHeader from "./UsersTableHeader";
import UsersTableRow from "./UsersTableRow";

const UsersTable = ({ users, showTrashed, setShowTrashed, showCount, setShowCount, onDeleteUser, onEditUser, onRestoreUser, onPermanentDelete }) => {
  const [searchName, setSearchName] = useState("");
  const [searchEmail, setSearchEmail] = useState("");
  const [searchPhone, setSearchPhone] = useState("");
  const [sortBy, setSortBy] = useState("name");
  const [order, setOrder] = useState("asc");

  // Filter users based on search inputs and trash status
  const filteredUsers = users.filter((user) => {
    const matchesName = user.name.toLowerCase().includes(searchName.toLowerCase());
    const matchesEmail = user.email.toLowerCase().includes(searchEmail.toLowerCase());
    const matchesPhone = user.phone.includes(searchPhone);
    const matchesTrashStatus = showTrashed ? user.isTrashed : !user.isTrashed;
    return matchesName && matchesEmail && matchesPhone && matchesTrashStatus;
  });

  const sortedUsers = useMemo(() => {
    const list = [...filteredUsers];
    const dir = order === 'asc' ? 1 : -1;
    list.sort((a, b) => {
      const va = (a[sortBy] || "").toString().toLowerCase();
      const vb = (b[sortBy] || "").toString().toLowerCase();
      if (va < vb) return -1 * dir;
      if (va > vb) return 1 * dir;
      return 0;
    });
    return list;
  }, [filteredUsers, sortBy, order]);

  const sortedHeader = (field) => {
    if (sortBy !== field) return '';
    return order === 'asc' ? '↑' : '↓';
  };

  const toggleSort = (field) => {
    if (sortBy === field) {
      setOrder((o) => (o === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortBy(field);
      setOrder('asc');
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
      <UsersTableHeader
        showTrashed={showTrashed}
        setShowTrashed={setShowTrashed}
        showCount={showCount}
        setShowCount={setShowCount}
      />
      
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-gray-50 dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
            <tr>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
                Sr. No.
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase cursor-pointer" onClick={() => toggleSort('name')}>
                <div className="flex items-center gap-2">
                  Name {sortedHeader('name')}
                </div>
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase cursor-pointer" onClick={() => toggleSort('email')}>
                <div className="flex items-center gap-2">
                  Email {sortedHeader('email')}
                </div>
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase cursor-pointer" onClick={() => toggleSort('phone')}>
                <div className="flex items-center gap-2">
                  Phone {sortedHeader('phone')}
                </div>
              </th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase">
                Action
              </th>
            </tr>
            <tr className="bg-white dark:bg-gray-800">
              <th className="px-6 py-4"></th>
              <th className="px-6 py-4">
                <input
                  type="text"
                  placeholder="Search"
                  value={searchName}
                  onChange={(e) => setSearchName(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </th>
              <th className="px-6 py-4">
                <input
                  type="text"
                  placeholder="Search"
                  value={searchEmail}
                  onChange={(e) => setSearchEmail(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </th>
              <th className="px-6 py-4">
                <input
                  type="text"
                  placeholder="Search"
                  value={searchPhone}
                  onChange={(e) => setSearchPhone(e.target.value)}
                  className="w-full px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                />
              </th>
              <th className="px-6 py-4"></th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {sortedUsers.length === 0 ? (
              <tr>
                <td colSpan="5" className="px-6 py-12 text-center text-gray-500 dark:text-gray-400">
                  {users.length === 0 ? "Not any users registered yet" : "No users match your search"}
                </td>
              </tr>
            ) : (
              sortedUsers.map((user, index) => (
                <UsersTableRow
                  key={user.id}
                  user={user}
                  index={index}
                  onDelete={onDeleteUser}
                  onEdit={onEditUser}
                  onRestore={onRestoreUser}
                  onPermanentDelete={onPermanentDelete}
                  showTrashed={showTrashed}
                />
              ))
            )}
          </tbody>
        </table>
      </div>
      
      {/* Pagination */}
      {users.length > 0 && (
        <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <div className="text-sm text-gray-600 dark:text-gray-400">
            1 - {sortedUsers.length} of {sortedUsers.length}
          </div>
          <div className="flex items-center gap-2">
            <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
              </svg>
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button className="px-3 py-1.5 bg-orange-500 text-white rounded-lg font-medium text-sm">
              1
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </button>
            <button className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 5l7 7-7 7M5 5l7 7-7 7" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default UsersTable;
