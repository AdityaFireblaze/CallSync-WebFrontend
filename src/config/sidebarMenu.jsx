import {
  HomeIcon,
  Cog6ToothIcon,
  UserGroupIcon,
  DocumentTextIcon,
  ChartBarIcon,
  WrenchScrewdriverIcon,
  QuestionMarkCircleIcon,
} from "@heroicons/react/24/outline";

export const sidebarMenu = [
  {
    name: "Dashboard",
    icon: HomeIcon,
    path: "/",
  },

  {
    name: "Manage",
    icon: Cog6ToothIcon,
    children: [
      { name: "Employees", path: "/manage/employees",},
      {name: "Exclude Phone Numbers",path: "/manage/exclude-phone-numbers", },
      {name: "Users",path: "/manage/users", },
      {name: "Call Note Templates",path: "/manage/call-note-templates", },
      {name: "Message Templates",path: "/manage/message-templates", },
      {name: "Call Recordings",path: "/manage/call-recordings", },
    ],
  },

  {
    name: "Leads",
    icon: UserGroupIcon,
    children: [
      { name: "My Leads", path: "/leads/my-leads" },
      { name: "Import Leads", path: "/leads/import-leads" },
      { name: "Lead Reports", path: "/leads/reports" },
      { name: "Status Report", path: "/leads/status-report" },
      { name: "Lead Not Contacted", path: "/leads/not-contacted" },
      { name: "Status Change Report", path: "/leads/status-change-report" },
      { name: "Lead Overview Report", path: "/leads/lead-overview-report" },
      { name: "Lead Tags", path: "/leads/lead-tags" },
      { name: "Lead Status", path: "/leads/lead-status" },
      { name: "Form Settings", path: "/leads/form-settings" },
    ],
  },
  {
    name: "Reports",
    icon: DocumentTextIcon,
    path: "/reports",
  },
  {
    name: "Connectors",
    icon: WrenchScrewdriverIcon,
    path: "/connectors",
  },
  {
    name: "Settings",
    icon: ChartBarIcon,
    path: "/settings",
  },
  {
    name: "Help & Support",
    icon: QuestionMarkCircleIcon,
    path: "/help",
  },
];
