import React from "react";
import StatCard from "./StatsCard";  
const StatsSection = ({ title, date, stats }) => {
  return (
    <div className="
      bg-white dark:bg-gray-800
      rounded-xl
      shadow-sm
      p-6
    ">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
          {title}
        </h2>

        <span className="text-sm text-gray-500 dark:text-gray-400">
          {date}
        </span>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        {stats.map((stat, index) => (
          <StatCard
            key={index}
            label={stat.label}
            value={stat.value}
            icon={stat.icon}
            color={stat.color}
          />
        ))}
      </div>
    </div>
  );
};

export default StatsSection;
