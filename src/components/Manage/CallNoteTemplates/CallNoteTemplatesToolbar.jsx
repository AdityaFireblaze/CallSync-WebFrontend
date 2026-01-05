import React from 'react';

const CallNoteTemplatesToolbar = ({ 
  onCreateTemplate, 
  showCount,
  onShowCountChange
}) => {
  return (
    <div className="mb-6 flex items-center justify-end gap-3">
      <button
        onClick={onCreateTemplate}
        className="bg-orange-500 hover:bg-orange-600 text-white px-5 py-2.5 rounded-md flex items-center gap-2 font-medium shadow-sm transition-colors"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        Create New Template
      </button>
      
      <div className="flex items-center gap-2">
        <span className="text-sm text-gray-600">Show</span>
        <select
          value={showCount}
          onChange={(e) => onShowCountChange(Number(e.target.value))}
          className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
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

export default CallNoteTemplatesToolbar;
