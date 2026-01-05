import React from 'react';

const CallRecordingsStats = ({ usedSpace = 0, totalSpace = 5 }) => {
  const availableSpace = totalSpace - usedSpace;
  const percentage = totalSpace > 0 ? (usedSpace / totalSpace) * 100 : 0;
  
  // Calculate stroke offset for circular progress
  const circumference = 2 * Math.PI * 70;
  const strokeOffset = circumference - (percentage / 100) * circumference;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex flex-col items-center">
        {/* Circular Progress */}
        <div className="relative w-48 h-48">
          <svg className="w-full h-full transform -rotate-90">
            {/* Background circle */}
            <circle
              cx="96"
              cy="96"
              r="70"
              stroke="currentColor"
              strokeWidth="12"
              fill="none"
              className="text-gray-200 dark:text-gray-700"
            />
            {/* Progress circle */}
            <circle
              cx="96"
              cy="96"
              r="70"
              stroke="currentColor"
              strokeWidth="12"
              fill="none"
              strokeLinecap="round"
              className="text-blue-500"
              style={{
                strokeDasharray: circumference,
                strokeDashoffset: strokeOffset,
                transition: 'stroke-dashoffset 0.5s ease'
              }}
            />
          </svg>
          {/* Center text */}
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-4xl font-bold text-gray-900 dark:text-white">
              {usedSpace}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">bytes</div>
            <div className="text-xs text-gray-500 dark:text-gray-500 mt-1">Used Space</div>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-8 mt-6">
          <div className="text-center">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Available Space</div>
            <div className="text-lg font-semibold text-gray-900 dark:text-white">{availableSpace} GB</div>
          </div>
          <div className="w-px h-12 bg-gray-300 dark:bg-gray-600"></div>
          <div className="text-center">
            <div className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Space</div>
            <div className="text-lg font-semibold text-gray-900 dark:text-white">{totalSpace} GB</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CallRecordingsStats;
