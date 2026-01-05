const StatCard = ({
  label,
  value,
  icon: Icon,
  color = "text-gray-600 dark:text-gray-300",
}) => {
  return (
    <div className="
      bg-gray-100/70 dark:bg-gray-700/40
      p-4
      rounded-lg
      min-h-18
      flex flex-col justify-between
    ">
      {/* Value */}
      <span className="text-lg font-semibold text-gray-900 dark:text-white">
        {value ?? "-"}
      </span>

      {/* Label */}
      <div className={`flex items-center gap-2 text-sm ${color}`}>
        {Icon && <Icon className="w-4 h-4" />}
        <span>{label}</span>
      </div>
    </div>
  );
};

export default StatCard;
