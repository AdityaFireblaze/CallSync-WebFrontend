import React from 'react';

const MessageTemplatesHeader = ({ onCreateTemplate }) => {
  return (
    <div className="flex items-start justify-between gap-6 mb-8">
      <div>
        <div className="flex items-center gap-3 mb-2">
          <div className="h-8 w-1 bg-gradient-to-b from-fuchsia-800 to-fuchsia-600 rounded-full"></div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
            Message Templates
          </h1>
        </div>
        <p className="text-sm text-gray-600 dark:text-gray-400 flex items-center gap-2">
          <svg 
            className="w-4 h-4 text-amber-500 flex-shrink-0" 
            fill="currentColor" 
            viewBox="0 0 20 20"
          >
            <path 
              fillRule="evenodd" 
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" 
              clipRule="evenodd" 
            />
          </svg>
          You can create, edit and delete WhatsApp Message Templates for your employees, 
          and they can access them through the Call Manager app.
        </p>
      </div>
      <button
        onClick={onCreateTemplate}
        className="flex items-center gap-1.5 px-3 py-2 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white rounded-lg font-medium text-sm shadow-lg hover:shadow-xl transition-all transform hover:scale-105 whitespace-nowrap"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
        Create Message Template
      </button>
    </div>
  );
};

export default MessageTemplatesHeader;
