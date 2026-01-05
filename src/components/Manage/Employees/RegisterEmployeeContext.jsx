import React, { createContext, useContext, useState } from "react";
import * as employeesApi from "../../../api/employees";
import { useAuth } from "../../../auth/AuthContext";

const RegisterEmployeeContext = createContext(null);

export const RegisterEmployeeProvider = ({ children }) => {
  const { token } = useAuth();
  const [basic, setBasic] = useState({ firstName: "", lastName: "", email: "", phone: "" });
  const [work, setWork] = useState({ department: "", designation: "", employeeId: "", joiningDate: "" });
  const [documents, setDocuments] = useState({ idProof: null, photo: null });
  const [loading, setLoading] = useState(false);
  const [employeeId, setEmployeeId] = useState(null);
  const [documentsUploaded, setDocumentsUploaded] = useState(false);
  const [registrationCompleted, setRegistrationCompleted] = useState(false);

  const updateBasic = (patch) => setBasic((p) => ({ ...p, ...patch }));
  const updateWork = (patch) => setWork((p) => ({ ...p, ...patch }));
  const updateDocuments = (patch) => setDocuments((p) => ({ ...p, ...patch }));

  // Create employee record on backend. DO NOT mark registration complete here.
  const createEmployeeRecord = async () => {
    setLoading(true);
    try {
      // client-side validation for required fields
      const missing = [];
      if (!basic.firstName || !basic.firstName.trim()) missing.push("firstName");
      if (!basic.phone || !basic.phone.toString().trim()) missing.push("phoneNumber");
      if (!work.department || !work.department.trim()) missing.push("department");
      if (missing.length) throw new Error(missing.join(", ") + " are required");

      const createRes = await employeesApi.createEmployee({
        firstName: basic.firstName,
        lastName: basic.lastName,
        email: basic.email,
        phoneNumber: basic.phone,
        department: work.department,
        designation: work.designation,
        employeeId: work.employeeId,
        joiningDate: work.joiningDate,
      }, token);
      // Backend returns id commonly at createRes.employee.id or createRes.employee.id
      let id = createRes?.employee?.id || createRes?.employee?._id || createRes?.id || createRes?._id;
      if (!id) {
        // as a fallback, try to read any nested employee id
        id = createRes?.employee || createRes;
        if (id && typeof id === 'object') id = id.id || id._id || null;
      }
      if (!id) throw new Error("Employee id not returned from server");
      setEmployeeId(id);

      // Initialize flags from create response when available (server is source of truth)
      const createdEmp = createRes?.employee || createRes;
      setDocumentsUploaded(Boolean(createdEmp?.documentsUploaded));
      setRegistrationCompleted(Boolean(createdEmp?.registrationCompleted));

      return createRes;
    } catch (err) {
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Upload documents for existing employee. Must be called after employee creation.
  // filesArg: optional { idProof, photo } object to avoid relying on possibly-stale context state
  // filesArg: { idProof, photo }
  // overrideId: optional employee id to use instead of context state (useful when state hasn't updated yet)
  const uploadDocuments = async (filesArg, overrideId) => {
    const idToUse = overrideId || employeeId;
    if (!idToUse) throw new Error("Employee must be created before uploading documents");
    setLoading(true);
    try {
      const formData = new FormData();
      const src = filesArg || documents;
      if (src.idProof) formData.append("idProof", src.idProof);
      if (src.photo) formData.append("photo", src.photo);
      const res = await employeesApi.uploadEmployeeDocuments(idToUse, formData, token);
      // Backend returns success=true on successful upload; set documentsUploaded accordingly
      if (res && res.success) {
        setDocumentsUploaded(true);
      }
      return res;
    } catch (err) {
      // Do not attempt rollback here — backend does not expose DELETE and backend is source of truth
      throw err;
    } finally {
      setLoading(false);
    }
  };

  // Complete registration only after documentsUploaded is true and backend PATCH succeeds
  const completeRegistrationRequest = async () => {
    if (!employeeId) throw new Error("Employee must be created before completing registration");
    if (!documentsUploaded) throw new Error("Documents must be uploaded before completing registration");
    setLoading(true);
    try {
      const res = await employeesApi.completeRegistration(employeeId, { completed: true }, token);
      // Use server response to set registrationCompleted
      const respEmp = res?.employee || res;
      if (respEmp && typeof respEmp.registrationCompleted !== 'undefined') {
        setRegistrationCompleted(Boolean(respEmp.registrationCompleted));
      } else if (res && res.success) {
        setRegistrationCompleted(true);
      }
      return res;
    } catch (err) {
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return (
    <RegisterEmployeeContext.Provider
      value={{
        basic,
        work,
        documents,
        loading,
        updateBasic,
        updateWork,
        updateDocuments,
        createEmployeeRecord,
        uploadDocuments,
        completeRegistrationRequest,
        employeeId,
        documentsUploaded,
        registrationCompleted,
      }}
    >
      {children}
    </RegisterEmployeeContext.Provider>
  );
};

export const useRegisterEmployee = () => useContext(RegisterEmployeeContext);

export default RegisterEmployeeContext;
