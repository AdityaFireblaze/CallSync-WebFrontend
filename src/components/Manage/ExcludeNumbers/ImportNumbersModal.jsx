import { useState } from "react";

const ImportNumbersModal = ({ isOpen, onClose, onImport }) => {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedFile, setSelectedFile] = useState(null);
  const [parsedData, setParsedData] = useState([]);
  const [validationErrors, setValidationErrors] = useState([]);
  const [importSummary, setImportSummary] = useState(null);
  const [duplicateHandling, setDuplicateHandling] = useState("ignore");
  const [selectedItems, setSelectedItems] = useState([]);
  const [editingItem, setEditingItem] = useState(null);
  const [editForm, setEditForm] = useState({ name: "", number: "" });

  const steps = [
    { number: 1, title: "Import CSV file", icon: "📁" },
    { number: 2, title: "Validate CSV", icon: "✓" },
    { number: 3, title: "Actions", icon: "👆" },
    { number: 4, title: "Summary", icon: "📄" },
  ];

  const handleFileSelect = (e) => {
    const file = e.target.files?.[0];
    if (file && file.type === "text/csv") {
      setSelectedFile(file);
      parseCSVFile(file);
    } else {
      alert("Please select a valid CSV file");
    }
  };

  const parseCSVFile = (file) => {
    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const content = event.target?.result;
        const lines = content.split("\n");
        const data = [];
        const errors = [];

        // Skip header row and parse data
        for (let i = 1; i < lines.length; i++) {
          const line = lines[i].trim();
          if (!line) continue;

          const [name, number] = line.split(",").map((s) => s.trim());
          
          if (!number) {
            errors.push(`Row ${i}: Contact Number is mandatory`);
            continue;
          }

          // Validate 10-digit number
          const digits = number.replace(/\D/g, "");
          if (digits.length !== 10) {
            errors.push(`Row ${i}: Contact Number must be 10 digits (found: ${digits})`);
            continue;
          }

          data.push({
            id: Date.now() + i,
            name: name || `Contact ${i}`,
            number: number,
            row: i,
          });
        }

        setParsedData(data);
        setValidationErrors(errors);
        setCurrentStep(2);
      } catch (error) {
        alert("Error parsing CSV file. Please check the format.");
      }
    };
    reader.readAsText(file);
  };

  const handleValidation = () => {
    if (validationErrors.length > 0) {
      alert(`Found ${validationErrors.length} validation errors. Please fix them before proceeding.`);
      return;
    }
    setCurrentStep(3);
  };

  const handleImport = () => {
    const successCount = parsedData.length;
    const failedCount = validationErrors.length;

    setImportSummary({
      total: successCount + failedCount,
      success: successCount,
      failed: failedCount,
    });

    onImport(parsedData);
    setCurrentStep(4);
  };

  const handleComplete = () => {
    resetModal();
    onClose();
  };

  const resetModal = () => {
    setCurrentStep(1);
    setSelectedFile(null);
    setParsedData([]);
    setValidationErrors([]);
    setImportSummary(null);
    setDuplicateHandling("ignore");
    setSelectedItems([]);
    setEditingItem(null);
    setEditForm({ name: "", number: "" });
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedItems(parsedData.map(item => item.id));
    } else {
      setSelectedItems([]);
    }
  };

  const handleSelectItem = (id) => {
    setSelectedItems(prev => {
      if (prev.includes(id)) {
        return prev.filter(item => item !== id);
      } else {
        return [...prev, id];
      }
    });
  };

  const handleRemoveItem = (id) => {
    setParsedData(prev => prev.filter(item => item.id !== id));
    setSelectedItems(prev => prev.filter(item => item !== id));
  };

  const handleRemoveSelected = () => {
    if (selectedItems.length === 0) return;
    if (confirm(`Are you sure you want to delete ${selectedItems.length} selected item(s)?`)) {
      setParsedData(prev => prev.filter(item => !selectedItems.includes(item.id)));
      setSelectedItems([]);
    }
  };

  const handleEditItem = (item) => {
    setEditingItem(item.id);
    setEditForm({ name: item.name, number: item.number });
  };

  const handleSaveEdit = () => {
    if (!editForm.number) {
      alert("Contact Number is mandatory");
      return;
    }

    const digits = editForm.number.replace(/\D/g, "");
    if (digits.length !== 10) {
      alert("Contact Number must be 10 digits");
      return;
    }

    setParsedData(prev => prev.map(item => 
      item.id === editingItem 
        ? { ...item, name: editForm.name || item.name, number: editForm.number }
        : item
    ));
    setEditingItem(null);
    setEditForm({ name: "", number: "" });
  };

  const handleCancelEdit = () => {
    setEditingItem(null);
    setEditForm({ name: "", number: "" });
  };

  const downloadSample = () => {
    const csvContent = "Contact Name,Contact Number\nJohn Doe,9876543210\nJane Smith,9123456789";
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sample_contacts.csv";
    a.click();
    window.URL.revokeObjectURL(url);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm transition-opacity duration-300"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div
          className="bg-white dark:bg-slate-800 rounded-xl shadow-2xl w-full max-w-4xl transform transition-all duration-300"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Header */}
          <div className="px-8 py-6 border-b border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Import Exclude Phone Numbers
              </h2>
              <button
                onClick={onClose}
                className="p-2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 rounded-lg transition-all"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>

          {/* Stepper */}
          <div className="px-8 py-8 border-b border-slate-200 dark:border-slate-700">
            <div className="flex items-center justify-between">
              {steps.map((step, index) => (
                <div key={step.number} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div
                      className={`w-16 h-16 rounded-full flex items-center justify-center text-2xl border-4 transition-all duration-300 ${
                        currentStep >= step.number
                          ? "bg-blue-600 border-blue-600 text-white"
                          : "bg-slate-100 dark:bg-slate-700 border-slate-300 dark:border-slate-600 text-slate-400"
                      }`}
                    >
                      {step.icon}
                    </div>
                    <div className="mt-3 text-center">
                      <p className="text-xs text-slate-500 dark:text-slate-400">Step {step.number}</p>
                      <p className={`text-sm font-semibold mt-1 ${
                        currentStep >= step.number
                          ? "text-slate-900 dark:text-white"
                          : "text-slate-400 dark:text-slate-500"
                      }`}>
                        {step.title}
                      </p>
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div className={`flex-1 h-1 mx-4 rounded transition-all duration-300 ${
                      currentStep > step.number
                        ? "bg-blue-600"
                        : "bg-slate-200 dark:bg-slate-700"
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Content */}
          <div className="px-8 py-8 min-h-[300px]">
            {/* Step 1: Import CSV */}
            {currentStep === 1 && (
              <div>
                <div className="border-l-4 border-blue-600 pl-4 mb-8">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    Select File
                  </h3>
                </div>

                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <p className="text-slate-600 dark:text-slate-400">
                      Supports CSV file with comma separated values
                    </p>
                    <label className="cursor-pointer">
                      <input
                        type="file"
                        accept=".csv"
                        onChange={handleFileSelect}
                        className="hidden"
                      />
                      <div className="flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 transition-all shadow-lg font-semibold">
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                        </svg>
                        Upload CSV
                      </div>
                    </label>
                  </div>

                  {selectedFile && (
                    <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                      <p className="text-sm text-green-700 dark:text-green-400">
                        ✓ Selected: {selectedFile.name}
                      </p>
                    </div>
                  )}

                  <div className="flex items-center gap-2 text-sm">
                    <button
                      onClick={downloadSample}
                      className="text-blue-600 dark:text-blue-400 hover:underline font-medium"
                    >
                      Download Sample
                    </button>
                    <span className="text-slate-500 dark:text-slate-400">
                      ( Please note that Contact Number is mandatory information )
                    </span>
                  </div>
                </div>
              </div>
            )}

            {/* Step 2: Validate CSV */}
            {currentStep === 2 && (
              <div>
                <div className="border-l-4 border-blue-600 pl-4 mb-8">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    CSV Validation Results
                  </h3>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                      <p className="text-sm text-blue-600 dark:text-blue-400">Total Rows</p>
                      <p className="text-2xl font-bold text-blue-700 dark:text-blue-300 mt-1">
                        {parsedData.length + validationErrors.length}
                      </p>
                    </div>
                    <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                      <p className="text-sm text-green-600 dark:text-green-400">Valid Rows</p>
                      <p className="text-2xl font-bold text-green-700 dark:text-green-300 mt-1">
                        {parsedData.length}
                      </p>
                    </div>
                    <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg">
                      <p className="text-sm text-red-600 dark:text-red-400">Errors</p>
                      <p className="text-2xl font-bold text-red-700 dark:text-red-300 mt-1">
                        {validationErrors.length}
                      </p>
                    </div>
                  </div>

                  {validationErrors.length > 0 && (
                    <div className="p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg max-h-48 overflow-y-auto">
                      <p className="text-sm font-semibold text-red-700 dark:text-red-400 mb-2">
                        Validation Errors:
                      </p>
                      <ul className="text-xs text-red-600 dark:text-red-300 space-y-1">
                        {validationErrors.map((error, index) => (
                          <li key={index}>• {error}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Step 3: Actions */}
            {currentStep === 3 && (
              <div>
                {/* Import Rules Section */}
                <div className="border-l-4 border-orange-500 pl-4 mb-8">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">
                    Exclude Numbers Import Rules
                  </h3>
                  
                  <div className="space-y-4">
                    <p className="text-base font-medium text-slate-700 dark:text-slate-300">
                      Handling duplicate Exclude Number records:
                    </p>
                    
                    <div className="flex items-center gap-8">
                      <label className="flex items-center gap-3 cursor-pointer group">
                        <input
                          type="radio"
                          name="duplicateHandling"
                          value="ignore"
                          checked={duplicateHandling === "ignore"}
                          onChange={(e) => setDuplicateHandling(e.target.value)}
                          className="w-5 h-5 text-blue-600 border-slate-300 focus:ring-blue-500 focus:ring-2 cursor-pointer"
                        />
                        <span className="text-base text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                          Ignore duplicates
                        </span>
                      </label>
                      
                      <label className="flex items-center gap-3 cursor-pointer group">
                        <input
                          type="radio"
                          name="duplicateHandling"
                          value="overwrite"
                          checked={duplicateHandling === "overwrite"}
                          onChange={(e) => setDuplicateHandling(e.target.value)}
                          className="w-5 h-5 text-blue-600 border-slate-300 focus:ring-blue-500 focus:ring-2 cursor-pointer"
                        />
                        <span className="text-base text-slate-700 dark:text-slate-300 group-hover:text-slate-900 dark:group-hover:text-white transition-colors">
                          Overwrite duplicates
                        </span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 4: Summary */}
            {currentStep === 4 && importSummary && (
              <div>
                <div className="border-l-4 border-green-600 pl-4 mb-8">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                    Import Complete!
                  </h3>
                </div>

                <div className="text-center space-y-6">
                  <div className="inline-flex items-center justify-center w-20 h-20 bg-green-100 dark:bg-green-900/30 rounded-full">
                    <svg className="w-10 h-10 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  </div>

                  <div>
                    <p className="text-lg text-slate-600 dark:text-slate-400 mb-4">
                      Successfully imported contacts
                    </p>
                    <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
                      <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                        <p className="text-sm text-green-600 dark:text-green-400">Success</p>
                        <p className="text-2xl font-bold text-green-700 dark:text-green-300 mt-1">
                          {importSummary.success}
                        </p>
                      </div>
                      <div className="p-4 bg-slate-50 dark:bg-slate-700 border border-slate-200 dark:border-slate-600 rounded-lg">
                        <p className="text-sm text-slate-600 dark:text-slate-400">Total</p>
                        <p className="text-2xl font-bold text-slate-700 dark:text-slate-300 mt-1">
                          {importSummary.total}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-8 py-6 border-t border-slate-200 dark:border-slate-700 flex items-center justify-between">
            <div className="flex items-center gap-3">
              {currentStep > 1 && currentStep !== 4 && (
                <button
                  onClick={() => setCurrentStep(currentStep - 1)}
                  className="px-6 py-2.5 text-sm font-semibold text-slate-600 dark:text-slate-400 border-2 border-slate-500 hover:bg-slate-50 dark:hover:bg-orange-900/20 rounded-lg transition-all flex items-center gap-2"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 17l-5-5m0 0l5-5m-5 5h12" />
                  </svg>
                  BACK
                </button>
              )}
              
              <button
                onClick={() => {
                  if (currentStep === 4) {
                    resetModal();
                  } else {
                    onClose();
                  }
                }}
               className="px-5 py-2.5 text-sm font-medium text-red-600 bg-red-50 border border-red-200 rounded-xl hover:bg-red-100 hover:border-red-300 transition-all duration-200 shadow-sm"
              >
                CANCEL
              </button>
            </div>

            {currentStep === 4 ? (
              <button
                onClick={handleComplete}
                className="px-6 py-2.5 text-sm font-semibold text-white bg-green-600 hover:bg-green-700 rounded-lg transition-all shadow-lg"
              >
                COMPLETE
              </button>
            ) : (
              <button
                onClick={() => {
                  if (currentStep === 1 && selectedFile) {
                    // Already parsed in handleFileSelect
                  } else if (currentStep === 2) {
                    handleValidation();
                  } else if (currentStep === 3) {
                    handleImport();
                  }
                }}
                disabled={currentStep === 1 && !selectedFile}
                className="px-6 py-2.5 text-sm font-semibold text-white bg-blue-500 hover:bg-blue-700 rounded-lg transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                NEXT
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
};

export default ImportNumbersModal;
