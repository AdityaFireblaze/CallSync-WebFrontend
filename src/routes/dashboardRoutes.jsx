import { Routes, Route } from "react-router-dom";
import ProtectedRoute from "../auth/ProtectedRoute";
import DashboardPage from "../pages/DashboardPage";
import EmployeesRoutes from "../pages/Manage/Employees/EmployeesRoutes";
import ExcludeNumbersPage from "../pages/Manage/ExcludeNumber/ExcludeNumbersPage";
import UsersPage from "../pages/Manage/Users/UsersPage";
import CallNoteTemplatesPage from "../pages/Manage/CallNoteTemplates/CallNoteTemplatesPage";
import MessageTemplatesPage from "../pages/Manage/MessageTemplates/MessageTemplatesPage";
import CallRecordingsPage from "../pages/Manage/CallRecordings/CallRecordingsPage";
import LoginPage from "../pages/Auth/LoginPage";
import RegisterPage from "../pages/Auth/RegisterPage";


const DashboardRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<ProtectedRoute><DashboardPage /></ProtectedRoute>} />
      <Route path="/manage/employees/*" element={<ProtectedRoute><EmployeesRoutes /></ProtectedRoute>} />
      <Route path="/manage/users" element={<ProtectedRoute><UsersPage /></ProtectedRoute>} />
      <Route path="/manage/exclude-phone-numbers" element={<ProtectedRoute><ExcludeNumbersPage /></ProtectedRoute>} />
      <Route path="/manage/call-note-templates" element={<ProtectedRoute><CallNoteTemplatesPage /></ProtectedRoute>} />
      <Route path="/manage/message-templates" element={<ProtectedRoute><MessageTemplatesPage /></ProtectedRoute>} />
      <Route path="/manage/call-recordings" element={<ProtectedRoute><CallRecordingsPage /></ProtectedRoute>} />
      <Route path="/login" element={<LoginPage />} />
      <Route path="/register" element={<RegisterPage />} />
      
    </Routes>
  );
};

export default DashboardRoutes;
