import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRegisterEmployee } from "../RegisterEmployeeContext";
import { CloudArrowUpIcon, DocumentIcon, XMarkIcon } from "@heroicons/react/24/outline";

const Documents = () => {
  const navigate = useNavigate();
  const { documents, updateDocuments, employeeId, createEmployeeRecord, uploadDocuments } = useRegisterEmployee();
  const [files, setFiles] = useState({
    idProof: documents.idProof || null,
    photo: documents.photo || null,
  });

  const handleFileChange = (e, fieldName) => {
    const file = e.target.files[0];
    if (file) {
      setFiles((prev) => ({ ...prev, [fieldName]: file }));
      updateDocuments({ [fieldName]: file });
    }
  };

  const removeFile = (fieldName) => {
    setFiles((prev) => ({ ...prev, [fieldName]: null }));
    updateDocuments({ [fieldName]: null });
  };

  const handleNext = (e) => {
    e.preventDefault();
    // Ensure employee exists then upload documents before allowing review
    (async () => {
      try {
        let createRes = null;
        if (!employeeId) {
          createRes = await createEmployeeRecord();
        }

        // Compute id from create response (server may return employee.id) or from context
        const idFromCreate =
          (createRes && (createRes?.employee?.id || createRes?.employee?._id || createRes?.id || createRes?.employeeId)) ||
          employeeId ||
          null;
        const uploadUrl = `${import.meta.env.VITE_API_URL.replace(/\/$/, '')}/api/admin/employees/${idFromCreate}/documents`;
        // Log debug info to console (non-blocking)
        // eslint-disable-next-line no-console
        console.debug("DEBUG: create response:", createRes || { id: idFromCreate }, "Upload URL:", uploadUrl);

        // upload documents now (pass local files to avoid setState timing issues)
        await uploadDocuments(files, idFromCreate);
        navigate("../review");
      } catch (err) {
        alert("Failed to upload documents: " + (err?.message || err));
      }
    })();
  };

  const handleBack = () => {
    navigate("../work");
  };

  return (
    <form onSubmit={handleNext} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* ID Proof Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-900 dark:text-gray-200 mb-2">
            ID Proof (Aadhar/PAN/Passport)
          </label>
          {files.idProof ? (
            <div className="flex items-center justify-between p-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700">
              <div className="flex items-center gap-3">
                <DocumentIcon className="h-8 w-8 text-orange-500" />
                <span className="text-sm text-gray-700 dark:text-gray-300 truncate max-w-[200px]">
                  {files.idProof.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => removeFile("idProof")}
                className="text-gray-400 dark:text-gray-500 hover:text-red-500"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:border-orange-500 transition">
              <CloudArrowUpIcon className="h-10 w-10 text-gray-400 dark:text-gray-500 mb-2" />
              <span className="text-sm text-gray-500 dark:text-gray-400">Click to upload</span>
              <input
                type="file"
                className="hidden"
                accept=".pdf,.jpg,.jpeg,.png"
                onChange={(e) => handleFileChange(e, "idProof")}
              />
            </label>
          )}
        </div>

        {/* Photo Upload */}
        <div>
          <label className="block text-sm font-medium text-gray-900 dark:text-gray-200 mb-2">
            Profile Photo
          </label>
          {files.photo ? (
            <div className="flex items-center justify-between p-4 border border-gray-300 dark:border-gray-600 rounded-lg bg-gray-50 dark:bg-gray-700">
              <div className="flex items-center gap-3">
                <DocumentIcon className="h-8 w-8 text-blue-500" />
                <span className="text-sm text-gray-700 dark:text-gray-300 truncate max-w-[200px]">
                  {files.photo.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => removeFile("photo")}
                className="text-gray-400 dark:text-gray-500 hover:text-red-500"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            </div>
          ) : (
            <label className="flex flex-col items-center justify-center p-8 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg cursor-pointer hover:border-orange-500 transition">
              <CloudArrowUpIcon className="h-10 w-10 text-gray-400 dark:text-gray-500 mb-2" />
              <span className="text-sm text-gray-500 dark:text-gray-400">Click to upload</span>
              <input
                type="file"
                className="hidden"
                accept=".jpg,.jpeg,.png"
                onChange={(e) => handleFileChange(e, "photo")}
              />
            </label>
          )}
        </div>
      </div>

      <div className="flex justify-between pt-4">
        <button
          type="button"
          onClick={handleBack}
          className="px-6 py-3 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg font-medium hover:bg-gray-50 dark:hover:bg-gray-700 transition"
        >
          Back
        </button>
        <button
          type="submit"
          className="px-6 py-3 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition"
        >
          Next: Review
        </button>
      </div>
    </form>
  );
};

export default Documents;
