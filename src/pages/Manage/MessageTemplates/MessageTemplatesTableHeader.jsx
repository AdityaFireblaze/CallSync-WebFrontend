import React from 'react';

const MessageTemplatesTableHeader = ({ 
  searchQuery, 
  onSearchChange, 
  selectedDate, 
  onDateChange,
  selectedTag,
  onTagChange,
  allSelected = false, 
  onToggleSelectAll 
}) => {
  return (
    <thead className="bg-gray-50 dark:bg-gray-700">
      <tr className="border-b border-gray-200 dark:border-gray-600">
        <th className="px-6 py-4 text-left text-sm font-medium text-gray-700 dark:text-gray-300 w-20">
          Select
        </th>
        <th className="px-6 py-4 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
          <div className="flex items-center gap-1">
            Template Title
            <svg className="w-4 h-4 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 9l4-4 4 4m0 6l-4 4-4-4" />
            </svg>
          </div>
        </th>
        <th className="px-6 py-4 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
          Tags
        </th>
        <th className="px-6 py-4 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
          <div className="flex items-center gap-1">
            Modified On
            <svg className="w-4 h-4 text-gray-400 dark:text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </th>
        <th className="px-6 py-4 text-left text-sm font-medium text-gray-700 dark:text-gray-300">
          Action
        </th>
      </tr>
      <tr className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-600">
        <td className="px-6 py-3 w-20">
          <input
            type="checkbox"
            checked={allSelected}
            onChange={(e) => onToggleSelectAll(e.target.checked)}
            className="w-5 h-5 rounded border-gray-300 dark:border-gray-600 text-blue-600 focus:ring-blue-500 dark:bg-gray-700 cursor-pointer"
          />
        </td>
        <td className="px-6 py-3">
          <div className="relative inline-block">
            <input
              type="text"
              placeholder="Search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              className="w-80 px-3 py-1.5 pr-9 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
            />
            <svg 
              className="absolute right-2.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </td>
        <td className="px-6 py-3">
          <div className="relative">
            <select
              value={selectedTag}
              onChange={(e) => onTagChange(e.target.value)}
              className="w-48 px-3 py-1.5 pr-8 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white appearance-none cursor-pointer"
            >
              <option value="">Select Tags</option>
              <option value="greeting">Greeting</option>
              <option value="follow-up">Follow-up</option>
              <option value="reminder">Reminder</option>
              <option value="promotion">Promotion</option>
              <option value="notification">Notification</option>
            </select>
            <svg 
              className="absolute right-2.5 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500 pointer-events-none"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </td>
        <td className="px-6 py-3">
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => onDateChange(e.target.value)}
            className="w-48 px-3 py-1.5 border border-gray-300 dark:border-gray-600 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
          />
        </td>
        <td className="px-6 py-3"></td>
      </tr>
    </thead>
  );
};

export default MessageTemplatesTableHeader;
