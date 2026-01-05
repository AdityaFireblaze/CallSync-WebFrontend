import { Routes, Route } from "react-router-dom";
import EmployeesPage from "../../../components/Manage/Employees/EmployeesPage";
import RegisterEmployeeLayout from "../../../components/Manage/Employees/RegisterEmployeeLayout";
import BasicDetails from "../../../components/Manage/Employees/steps/BasicDetails";
import WorkDetails from "../../../components/Manage/Employees/steps/WorkDetails";
import Documents from "../../../components/Manage/Employees/steps/Documents";
import Review from "../../../components/Manage/Employees/steps/Review";

const EmployeesRoutes = () => {
  return (
    <Routes>
      <Route index element={<EmployeesPage />} />

      <Route path="register" element={<RegisterEmployeeLayout />}>
        <Route path="basic" element={<BasicDetails />} />
        <Route path="work" element={<WorkDetails />} />
        <Route path="documents" element={<Documents />} />
        <Route path="review" element={<Review />} />
      </Route>
    </Routes>
  );
};

export default EmployeesRoutes;
