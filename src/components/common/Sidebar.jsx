import { useState } from "react";
import { NavLink, useLocation } from "react-router-dom";
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import { sidebarMenu } from "../../config/sidebarMenu";

const Sidebar = () => {
  const location = useLocation();
  const [openMenus, setOpenMenus] = useState({
    Manage: location.pathname.startsWith("/manage"),
    Leads: location.pathname.startsWith("/leads"),
  });

  const toggleMenu = (menuName) => {
    setOpenMenus((prev) => ({
      ...prev,
      [menuName]: !prev[menuName],
    }));
  };

  return (
    <aside className="w-60 h-full bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-700 overflow-y-auto">
      <div className="px-6 py-4 text-xs font-semibold tracking-wider text-gray-400 uppercase">
        Menu
      </div>

      <nav className="flex flex-col gap-1 px-2 pb-4">
        {sidebarMenu.map((item) => {
          const Icon = item.icon;

          /* 🔹 DROPDOWN ITEM */
          if (item.children) {
            const isOpen = openMenus[item.name] || false;
            
            return (
              <div key={item.name}>
                <button
                  onClick={() => toggleMenu(item.name)}
                  className="flex w-full items-center justify-between gap-3 px-4 py-3 rounded-lg
                  text-sm font-medium text-gray-700 dark:text-gray-300
                  hover:bg-gray-100 dark:hover:bg-gray-800 transition"
                >
                  <div className="flex items-center gap-3">
                    <Icon className="h-5 w-5" />
                    <span>{item.name}</span>
                  </div>

                  <ChevronDownIcon
                    className={`h-4 w-4 transition-transform ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="ml-6 mt-1 flex flex-col gap-1 border-l border-gray-200 dark:border-gray-700 pl-3">
                    {item.children.map((child) => (
                      <NavLink
                        key={child.name}
                        to={child.path}
                        className={({ isActive }) =>
                          `px-3 py-2 rounded-md text-sm transition
                          ${
                            isActive
                              ? "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400"
                              : "text-gray-600 hover:bg-gray-100 dark:text-gray-400 dark:hover:bg-gray-800"
                          }`
                        }
                      >
                        {child.name}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          /* 🔹 NORMAL LINK */
          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition
                ${
                  isActive
                    ? "bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400"
                    : "text-gray-700 hover:bg-gray-100 dark:text-gray-300 dark:hover:bg-gray-800"
                }`
              }
            >
              <Icon className="h-5 w-5" />
              <span>{item.name}</span>
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};

export default Sidebar;
