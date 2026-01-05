import { useState, useEffect } from "react";
import { listEmployees } from "../../../api/employees";

const CreateUserModal = ({ isOpen, onClose, onUserCreated, onUserUpdated, editingUser }) => {
  const isEditMode = !!editingUser;
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    mobile: "",
    role: "user",
    accessType: "all_employees",
    selectedEmployees: [],
    permissions: {
      dashboard: { view: true, export: false },
      reports: { view: true, create: false, edit: false, delete: false },
      calls: { view: true, listen: false, download: false },
      employees: { view: false, add: false, edit: false, delete: false },
      users: { view: false, add: false, edit: false, delete: false },
      settings: { view: false, edit: false },
    },
  });

  const [errors, setErrors] = useState({});
  const [searchEmployee, setSearchEmployee] = useState("");

  const steps = [
    { number: 1, title: "Basic Details", icon: "user" },
    { number: 2, title: "Employee Access", icon: "users" },
    { number: 3, title: "Permissions", icon: "shield" },
    { number: 4, title: "Review", icon: "check" },
  ];

  const [employees, setEmployees] = useState([]);
  const [loadingEmployees, setLoadingEmployees] = useState(false);

  const roles = [
    { value: "admin", label: "Admin", desc: "Full system access" },
    { value: "manager", label: "Manager", desc: "Manage team & reports" },
    { value: "user", label: "User", desc: "View access only" },
  ];

  const validateStep = () => {
    const newErrors = {};

    if (currentStep === 1) {
      if (!formData.name.trim()) newErrors.name = "Name is required";
      if (!formData.email.trim()) {
        newErrors.email = "Email is required";
      } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
        newErrors.email = "Invalid email format";
      }
      if (!formData.mobile.trim()) {
        newErrors.mobile = "Mobile number is required";
      } else if (!/^\d{10}$/.test(formData.mobile)) {
        newErrors.mobile = "Must be 10 digits";
      }
    }

    if (currentStep === 2) {
      if (formData.accessType === "specific_employees" && formData.selectedEmployees.length === 0) {
        newErrors.employees = "Select at least one employee";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      if (currentStep === 4) {
        console.log("Form submitted:", formData);
        if (isEditMode) {
          onUserUpdated(formData);
        } else {
          onUserCreated(formData);
        }
        handleClose();
      } else {
        setCurrentStep(currentStep + 1);
      }
    }
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
    setErrors({});
  };

  const handleClose = () => {
    setCurrentStep(1);
    setFormData({
      name: "",
      email: "",
      mobile: "",
      role: "user",
      accessType: "all_employees",
      selectedEmployees: [],
      permissions: {
        dashboard: { view: true, export: false },
        reports: { view: true, create: false, edit: false, delete: false },
        calls: { view: true, listen: false, download: false },
        employees: { view: false, add: false, edit: false, delete: false },
        users: { view: false, add: false, edit: false, delete: false },
        settings: { view: false, edit: false },
      },
    });
    setErrors({});
    setSearchEmployee("");
    onClose();
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: "" }));
    }
  };

  const handlePermissionToggle = (module, action) => {
    setFormData((prev) => ({
      ...prev,
      permissions: {
        ...prev.permissions,
        [module]: {
          ...prev.permissions[module],
          [action]: !prev.permissions[module][action],
        },
      },
    }));
  };

  const toggleAllPermissions = (module, enable) => {
    const updatedModule = {};
    Object.keys(formData.permissions[module]).forEach((action) => {
      updatedModule[action] = enable;
    });
    setFormData((prev) => ({
      ...prev,
      permissions: {
        ...prev.permissions,
        [module]: updatedModule,
      },
    }));
  };

  const handleEmployeeToggle = (employeeId) => {
    setFormData((prev) => ({
      ...prev,
      selectedEmployees: prev.selectedEmployees.includes(employeeId)
        ? prev.selectedEmployees.filter((id) => id !== employeeId)
        : [...prev.selectedEmployees, employeeId],
    }));
  };

  // Populate form when editing
  useEffect(() => {
    if (editingUser) {
      setFormData({
        name: editingUser.name || "",
        email: editingUser.email || "",
        mobile: editingUser.phone || "",
        role: editingUser.role || "user",
        accessType: editingUser.accessType || "all_employees",
        selectedEmployees: editingUser.selectedEmployees || [],
        permissions: editingUser.permissions || {
          dashboard: { view: true, export: false },
          reports: { view: true, create: false, edit: false, delete: false },
          calls: { view: true, listen: false, download: false },
          employees: { view: false, add: false, edit: false, delete: false },
          users: { view: false, add: false, edit: false, delete: false },
          settings: { view: false, edit: false },
        },
      });
    }
  }, [editingUser]);

  useEffect(() => {
    let mounted = true;
    setLoadingEmployees(true);
    listEmployees()
      .then((data) => {
        if (!mounted) return;
        setEmployees(data || []);
      })
      .catch((err) => console.error('Load employees error', err))
      .finally(() => mounted && setLoadingEmployees(false));
    return () => (mounted = false);
  }, []);

  const filteredEmployees = employees.filter(
    (emp) =>
      emp.name.toLowerCase().includes(searchEmployee.toLowerCase()) ||
      emp.email.toLowerCase().includes(searchEmployee.toLowerCase())
  );

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] overflow-hidden flex flex-col animate-fadeIn">
        {/* Header */}
        <div className="px-8 py-6 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 dark:text-white">{isEditMode ? "Edit User" : "Add New User"}</h2>
              <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">
                Step {currentStep} of {steps.length} - {steps[currentStep - 1].title}
              </p>
            </div>
            <button
              onClick={handleClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg p-2 transition-all"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>

        {/* Progress Stepper */}
        <div className="px-5 py-2 bg-gray-50 dark:bg-gray-900/50 border-b border-gray-200 dark:border-gray-700">
          <div className="flex items-center justify-between max-w-3xl mx-auto">
            {steps.map((step, index) => (
              <div key={step.number} className="flex items-center flex-1">
                <div className="flex flex-col items-center flex-1">
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center text-lg font-semibold transition-all duration-300 ${
                      currentStep > step.number
                        ? "bg-green-500 text-white"
                        : currentStep === step.number
                        ? "bg-blue-700 text-white ring-4 ring-blue-100 dark:ring-blue-900/30"
                        : "bg-gray-200 dark:bg-gray-700 text-gray-400 dark:text-gray-500"
                    }`}
                  >
                    {currentStep > step.number ? (
                      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    ) : (
                      step.number
                    )}
                  </div>
                  <span
                    className={`mt-2 text-xs font-medium transition-colors ${
                      currentStep >= step.number
                        ? "text-gray-900 dark:text-white"
                        : "text-gray-400 dark:text-gray-500"
                    }`}
                  >
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={`flex-1 h-1 mx-4 mb-6 rounded-full transition-all duration-300 ${
                      currentStep > step.number
                        ? "bg-green-500"
                        : "bg-gray-200 dark:bg-gray-700"
                    }`}
                  />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Form Content */}
        <div className="flex-1 overflow-y-auto p-8">
          {/* Step 1: Basic Details */}
          {currentStep === 1 && (
            <div className="max-w-2xl mx-auto space-y-6 animate-fadeIn">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500 dark:bg-gray-700 dark:text-white transition-all ${
                      errors.name ? "border-red-500" : "border-gray-300 dark:border-gray-600"
                    }`}
                    placeholder="Enter full name"
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Mobile Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={formData.mobile}
                    onChange={(e) => handleInputChange("mobile", e.target.value)}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500 dark:bg-gray-700 dark:text-white transition-all ${
                      errors.mobile ? "border-red-500" : "border-gray-300 dark:border-gray-600"
                    }`}
                    placeholder="10-digit mobile number"
                    maxLength={10}
                  />
                  {errors.mobile && (
                    <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {errors.mobile}
                    </p>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-2">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-gray-500 focus:border-gray-500 dark:bg-gray-700 dark:text-white transition-all ${
                      errors.email ? "border-red-500" : "border-gray-300 dark:border-gray-600"
                    }`}
                    placeholder="Enter email address"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-sm text-red-500 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {errors.email}
                    </p>
                  )}
                </div>

                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 dark:text-gray-300 mb-3">
                    Select Role <span className="text-red-500">*</span>
                  </label>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {roles.map((role) => (
                      <label
                        key={role.value}
                        className={`relative flex flex-col p-4 border-2 rounded-lg cursor-pointer transition-all ${
                          formData.role === role.value
                            ? "border-blue-700 bg-blue-50 dark:bg-blue-900/20"
                            : "border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-700"
                        }`}
                      >
                        <input
                          type="radio"
                          name="role"
                          value={role.value}
                          checked={formData.role === role.value}
                          onChange={(e) => handleInputChange("role", e.target.value)}
                          className="sr-only"
                        />
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold text-gray-900 dark:text-white">{role.label}</span>
                          {formData.role === role.value && (
                            <svg className="w-5 h-5 text-blue-700" fill="currentColor" viewBox="0 0 20 20">
                              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                            </svg>
                          )}
                        </div>
                        <span className="text-xs text-gray-500 dark:text-gray-400">{role.desc}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Employee Access */}
          {currentStep === 2 && (
            <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn">
              <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
                <p className="text-sm text-blue-800 dark:text-blue-200">
                  Choose which employees this user can access and manage
                </p>
              </div>

              <div className="space-y-4">
                <label className="flex items-start p-4 border-2 rounded-lg cursor-pointer transition-all hover:bg-gray-50 dark:hover:bg-gray-700/50 ${
                  formData.accessType === 'all_employees'
                    ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20'
                    : 'border-gray-200 dark:border-gray-700'
                }">
                  <input
                    type="radio"
                    name="accessType"
                    value="all_employees"
                    checked={formData.accessType === "all_employees"}
                    onChange={(e) => handleInputChange("accessType", e.target.value)}
                    className="mt-1 w-4 h-4 text-orange-500 focus:ring-orange-500"
                  />
                  <div className="ml-3 flex-1">
                    <div className="font-semibold text-gray-900 dark:text-white">All Employees</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      User can access and manage all employees in the organization
                    </div>
                  </div>
                </label>

                <label className={`flex items-start p-4 border-2 rounded-lg cursor-pointer transition-all hover:bg-gray-50 dark:hover:bg-gray-700/50 ${
                  formData.accessType === 'specific_employees'
                    ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20'
                    : 'border-gray-200 dark:border-gray-700'
                }`}>
                  <input
                    type="radio"
                    name="accessType"
                    value="specific_employees"
                    checked={formData.accessType === "specific_employees"}
                    onChange={(e) => handleInputChange("accessType", e.target.value)}
                    className="mt-1 w-4 h-4 text-orange-500 focus:ring-orange-500"
                  />
                  <div className="ml-3 flex-1">
                    <div className="font-semibold text-gray-900 dark:text-white">Specific Employees</div>
                    <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
                      Select specific employees this user can access
                    </div>
                  </div>
                </label>
              </div>

              {formData.accessType === "specific_employees" && (
                <div className="mt-6 space-y-3 animate-fadeIn">
                  <div className="relative">
                    <input
                      type="text"
                      value={searchEmployee}
                      onChange={(e) => setSearchEmployee(e.target.value)}
                      placeholder="Search by name or email..."
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-orange-500 dark:bg-gray-700 dark:text-white"
                    />
                    <svg className="absolute left-3 top-3.5 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                    </svg>
                  </div>

                  <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
                    <div className="max-h-80 overflow-y-auto">
                      {filteredEmployees.map((emp, index) => (
                        <label
                          key={emp.id}
                          className={`flex items-center gap-4 p-4 hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer transition-colors ${
                            index !== filteredEmployees.length - 1 ? "border-b border-gray-100 dark:border-gray-700" : ""
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={formData.selectedEmployees.includes(emp.id)}
                            onChange={() => handleEmployeeToggle(emp.id)}
                            className="w-5 h-5 text-orange-500 focus:ring-orange-500 rounded"
                          />
                          <div className="flex-1">
                            <div className="font-medium text-gray-900 dark:text-white">{emp.name}</div>
                            <div className="text-sm text-gray-500 dark:text-gray-400 flex items-center gap-2 mt-1">
                              <span>{emp.email}</span>
                              <span className="text-gray-300 dark:text-gray-600">•</span>
                              <span className="px-2 py-0.5 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded">
                                {emp.role}
                              </span>
                            </div>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  {formData.selectedEmployees.length > 0 && (
                    <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400 bg-green-50 dark:bg-green-900/20 px-4 py-2 rounded-lg">
                      <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                      </svg>
                      <span>{formData.selectedEmployees.length} employee(s) selected</span>
                    </div>
                  )}

                  {errors.employees && (
                    <p className="text-sm text-red-500 flex items-center gap-1">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                      </svg>
                      {errors.employees}
                    </p>
                  )}
                </div>
              )}
            </div>
          )}

          {/* Step 3: Permissions */}
          {currentStep === 3 && (
            <div className="max-w-4xl mx-auto space-y-6 animate-fadeIn">
              {Object.entries(formData.permissions).map(([module, actions]) => (
                <div key={module} className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
                  <div className="bg-gradient-to-r from-gray-50 to-gray-100 dark:from-gray-700 dark:to-gray-800 px-2 py-1 flex items-center justify-between border-b border-gray-200 dark:border-gray-700">
                    <h4 className="font-semibold text-gray-900 dark:text-white capitalize text-lg">
                      {module}
                    </h4>
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => toggleAllPermissions(module, true)}
                        className="text-xs px-2 py-1 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 rounded-md font-medium transition-colors"
                      >
                        Select All
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleAllPermissions(module, false)}
                        className="text-xs px-2 py-1 text-red-600 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-md font-medium transition-colors"
                      >
                        Clear All
                      </button>
                    </div>
                  </div>
                  <div className="p-3">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {Object.entries(actions).map(([action, enabled]) => (
                        <label
                          key={action}
                          className="flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700/50 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors group"
                        >
                          <span className="text-sm font-medium text-gray-700 dark:text-gray-300 capitalize">
                            {action.replace(/([A-Z])/g, " $1").trim()}
                          </span>
                          <button
                            type="button"
                            onClick={() => handlePermissionToggle(module, action)}
                            className={`relative inline-flex h-6 w-11 items-center rounded-full transition-all duration-200 ${
                              enabled ? "bg-emerald-600" : "bg-gray-300 dark:bg-gray-600"
                            }`}
                          >
                            <span
                              className={`inline-block h-4 w-4 transform rounded-full bg-white shadow-lg transition-transform duration-200 ${
                                enabled ? "translate-x-6" : "translate-x-1"
                              }`}
                            />
                          </button>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Step 4: Review */}
          {currentStep === 4 && (
            <div className="max-w-3xl mx-auto space-y-6 animate-fadeIn">
              <div className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 border border-green-500 dark:border-green-800 rounded-lg p-2 text-center">
                <svg className="w-16 h-16 mx-auto text-green-700 mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Review User Details</h3>
                <p className="text-gray-600 dark:text-gray-400">Please review the information before creating the user</p>
              </div>

              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
                <div className="bg-gradient-to-r from-zinc-800 to-zinc-600 px-6 py-3">
                  <h4 className="font-semibold text-white">Basic Information</h4>
                </div>
                <div className="p-2 grid grid-cols-2 gap-2">
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Full Name</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{formData.name}</p>
                  </div>
                  <div>
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Mobile</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{formData.mobile}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Email</p>
                    <p className="font-semibold text-gray-900 dark:text-white">{formData.email}</p>
                  </div>
                  <div className="col-span-2">
                    <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">Role</p>
                    <span className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 capitalize">
                      {formData.role}
                    </span>
                  </div>
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
                <div className="bg-gradient-to-r from-zinc-800 to-zinc-600 px-6 py-3">
                  <h4 className="font-semibold text-white">Employee Access</h4>
                </div>
                <div className="p-3">
                  <p className="font-semibold text-gray-900 dark:text-white mb-2 capitalize">
                    {formData.accessType.replace("_", " ")}
                  </p>
                  {formData.accessType === "specific_employees" && formData.selectedEmployees.length > 0 && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {employees
                        .filter((emp) => formData.selectedEmployees.includes(emp.id))
                        .map((emp) => (
                          <span
                            key={emp.id}
                            className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300"
                          >
                            {emp.name}
                          </span>
                        ))}
                    </div>
                  )}
                </div>
              </div>

              <div className="bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-xl overflow-hidden">
                <div className="bg-gradient-to-r from-zinc-800 to-zinc-600 px-6 py-3">
                  <h4 className="font-semibold text-white">Permissions Summary</h4>
                </div>
                <div className="p-4 space-y-3">
                  {Object.entries(formData.permissions).map(([module, actions]) => {
                    const enabledCount = Object.values(actions).filter(Boolean).length;
                    const totalCount = Object.keys(actions).length;
                    return (
                      <div key={module} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700/50 rounded-lg">
                        <span className="font-medium text-gray-900 dark:text-white capitalize">{module}</span>
                        <span className={`text-sm px-3 py-1 rounded-full ${
                          enabledCount === totalCount
                            ? "bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-300"
                            : enabledCount > 0
                            ? "bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300"
                            : "bg-gray-200 dark:bg-gray-600 text-gray-700 dark:text-gray-300"
                        }`}>
                          {enabledCount} of {totalCount} enabled
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-8 py-4 border-t border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 flex items-center justify-between">
          <button
            type="button"
            onClick={currentStep === 1 ? handleClose : handleBack}
            className="px-6 py-2.5 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 font-medium transition-colors flex items-center gap-2"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            {currentStep === 1 ? "Cancel" : "Back"}
          </button>
          <button
            type="button"
            onClick={handleNext}
            className="px-6 py-2.5 bg-gradient-to-r from-blue-800 to-blue-600 text-white rounded-lg hover:from-emerald-800 hover:to-emerald-700 font-medium shadow-lg hover:shadow-xl transform hover:scale-105 transition-all flex items-center gap-2"
          >
            {currentStep === 4 ? (isEditMode ? "Update User" : "Create User") : "Next"}
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={currentStep === 4 ? "M5 13l4 4L19 7" : "M9 5l7 7-7 7"} />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
};

export default CreateUserModal;
