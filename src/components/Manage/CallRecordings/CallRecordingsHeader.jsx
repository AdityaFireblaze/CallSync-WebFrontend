import React from 'react';

const CallRecordingsHeader = () => {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-3 mb-4">
        <div className="h-8 w-1 bg-gradient-to-b from-cyan-600 to-cyan-700 rounded-full"></div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
          Manage Call Recordings
        </h1>
      </div>
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <p className="text-sm text-gray-700 dark:text-gray-300 flex items-start gap-2">
          <svg 
            className="w-5 h-5 text-blue-500 flex-shrink-0 mt-0.5" 
            fill="currentColor" 
            viewBox="0 0 20 20"
          >
            <path 
              fillRule="evenodd" 
              d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" 
              clipRule="evenodd" 
            />
          </svg>
          <span>
            This feature is an add-on that is currently accessible during the trial period. After the trial period ends, you will need to purchase this feature to continue using it. For more details on pricing, please visit:{' '}
            <a 
              href="https://callmanager.co/pricing/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 underline font-medium"
            >
              https://callmanager.co/pricing/
            </a>
          </span>
        </p>
      </div>
    </div>
  );
};

export default CallRecordingsHeader;
