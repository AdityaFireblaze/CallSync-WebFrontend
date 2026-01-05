import { useState, useEffect } from "react";
import ExcludeNumbersTable from "../../../components/Manage/ExcludeNumbers/ExcludeNumbersTable";
import AddNumberModal from "../../../components/Manage/ExcludeNumbers/AddNumberModal";
import ImportNumbersModal from "../../../components/Manage/ExcludeNumbers/ImportNumbersModal";
import { listExcludedNumbers, createExcludedNumber, deleteExcludedNumber } from '../../../api/excludedNumbers';

const ExcludeNumbersPage = () => {
  const [excludedNumbers, setExcludedNumbers] = useState([]);
  const [showCount, setShowCount] = useState(25);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isImportModalOpen, setIsImportModalOpen] = useState(false);
  const [selectedNumbers, setSelectedNumbers] = useState([]);

  const handleAddNumber = () => {
    setIsAddModalOpen(true);
  };

  const handleAddNumberSubmit = async (newNumber) => {
    try {
      await createExcludedNumber({ name: newNumber.name, number: newNumber.number });
      const data = await listExcludedNumbers();
      setExcludedNumbers(data);
      setIsAddModalOpen(false);
    } catch (err) { console.error(err); alert('Add failed'); }
  };

  const handleImportNumbers = () => {
    setIsImportModalOpen(true);
  };

  const handleImportSubmit = (importedNumbers) => {
    // Persist each imported number then refresh list
    (async () => {
      try {
        for (const n of importedNumbers) {
          await createExcludedNumber({ name: n.name, number: n.number });
        }
        const data = await listExcludedNumbers();
        setExcludedNumbers(data);
        setIsImportModalOpen(false);
      } catch (err) { console.error(err); alert('Import failed'); }
    })();
  };

  useEffect(() => {
    let mounted = true;
    listExcludedNumbers()
      .then((data) => mounted && setExcludedNumbers(data))
      .catch((err) => console.error('Load excluded numbers error', err));
    return () => (mounted = false);
  }, []);

  const handleDeleteNumber = (id) => {
    (async () => {
      try {
        await deleteExcludedNumber(id);
        const data = await listExcludedNumbers();
        setExcludedNumbers(data);
      } catch (err) { console.error(err); alert('Delete failed'); }
    })();
  };

  const handleDeleteSelected = () => {
    if (selectedNumbers.length === 0) return;
    if (confirm(`Are you sure you want to delete ${selectedNumbers.length} selected number(s)?`)) {
      setExcludedNumbers((prev) => prev.filter((num) => !selectedNumbers.includes(num.id)));
      setSelectedNumbers([]);
    }
  };

  return (
    <div className="w-full space-y-6">
      {/* Header with Stats */}
      <div className="flex items-start justify-between gap-6">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <div className="h-8 w-1 bg-gradient-to-b from-blue-500 to-blue-600 rounded-full"></div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">
              Manage Exclude Phone Numbers
            </h1>
          </div>
          <p className="text-sm text-gray-600 dark:text-gray-400">
            Manage numbers excluded from call analysis and reports
          </p>
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 px-6 py-3">
          <div className="text-sm text-gray-600 dark:text-gray-400">Total Excluded</div>
          <div className="text-2xl font-bold text-blue-900 dark:text-blue-500">{excludedNumbers.length}</div>
          <div className="text-xs text-gray-500 dark:text-gray-500">of 1500 max</div>
        </div>
      </div>

      {/* Info Banner */}
      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-5 flex items-start gap-4">
        <div className="p-2 bg-white dark:bg-gray-800 rounded-lg">
          <svg className="w-5 h-5 text-amber-600 dark:text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <div>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white mb-1">Important Information</h3>
          <p className="text-sm text-gray-700 dark:text-gray-300 leading-relaxed">
            The numbers you will add here will be automatically excluded from all the reports. 
            However, call logs will be synchronized for these numbers. Maximum 1500 numbers can be excluded.
          </p>
        </div>
      </div>

      {/* Action Bar */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-5">
        <div className="flex items-center justify-between">
          <div className="flex gap-3">
            <button 
              onClick={handleAddNumber}
              className="group flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-800 hover:to-blue-800 text-white rounded-lg transition-all duration-200 font-semibold text-sm shadow-lg hover:shadow-xl transform hover:scale-105"
            >
              <svg className="w-4 h-4 group-hover:rotate-90 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Add Number
            </button>
            <button 
              onClick={handleImportNumbers}
              className="group flex items-center gap-2 px-5 py-2.5 bg-white dark:bg-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600 text-gray-700 dark:text-gray-200 border-2 border-gray-300 dark:border-gray-600 hover:border-blue-500 dark:hover:border-blue-500 rounded-lg transition-all duration-200 font-semibold text-sm shadow-sm hover:shadow-md"
            >
              <svg className="w-4 h-4 group-hover:translate-y-0.5 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              Import Numbers
            </button>
            {selectedNumbers.length > 0 && (
              <button 
                onClick={handleDeleteSelected}
                className="flex items-center gap-2 px-5 py-2.5 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all duration-200 font-semibold text-sm shadow-lg hover:shadow-xl"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                </svg>
                Delete ({selectedNumbers.length})
              </button>
            )}
          </div>
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-gray-600 dark:text-gray-400">Show</span>
            <select
              value={showCount}
              onChange={(e) => setShowCount(Number(e.target.value))}
              className="px-4 py-2 border-2 border-gray-300 dark:border-gray-600 rounded-lg text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100 hover:border-gray-400 dark:hover:border-gray-500 transition-all duration-200 cursor-pointer"
            >
              <option value={10}>10</option>
              <option value={25}>25</option>
              <option value={50}>50</option>
              <option value={100}>100</option>
            </select>
          </div>
        </div>
      </div>

      {/* Table Section */}
      <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden">
        <ExcludeNumbersTable 
          numbers={excludedNumbers} 
          onDelete={handleDeleteNumber}
          selectedNumbers={selectedNumbers}
          setSelectedNumbers={setSelectedNumbers}
        />
      </div>

      {/* Add Number Modal */}
      <AddNumberModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAdd={handleAddNumberSubmit}
      />

      {/* Import Numbers Modal */}
      <ImportNumbersModal
        isOpen={isImportModalOpen}
        onClose={() => setIsImportModalOpen(false)}
        onImport={handleImportSubmit}
      />
    </div>
  );
};

export default ExcludeNumbersPage;
