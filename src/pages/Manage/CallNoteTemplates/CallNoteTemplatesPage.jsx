import React, { useState, useEffect } from 'react';
import CallNoteTemplatesHeader from '../../../components/Manage/CallNoteTemplates/CallNoteTemplatesHeader';
import CallNoteTemplatesTable from '../../../components/Manage/CallNoteTemplates/CallNoteTemplatesTable';
import CallNoteTemplatesEmptyState from '../../../components/Manage/CallNoteTemplates/CallNoteTemplatesEmptyState';
import CreateTemplateModal from '../../../components/Manage/CallNoteTemplates/CreateTemplateModal';
import DeleteConfirmationModal from '../../../components/Manage/CallNoteTemplates/DeleteConfirmationModal';
import { listCallNoteTemplates, createCallNoteTemplate, updateCallNoteTemplate, deleteCallNoteTemplate } from '../../../api/callNoteTemplates';

const CallNoteTemplatesPage = () => {
  const [templates, setTemplates] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [showCount, setShowCount] = useState(25);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState(null);
  const [selectedTemplates, setSelectedTemplates] = useState([]);
  const [deleteConfirmation, setDeleteConfirmation] = useState({ isOpen: false, id: null, isBulk: false });

  useEffect(() => {
    let mounted = true;
    listCallNoteTemplates()
      .then((data) => mounted && setTemplates(data))
      .catch((err) => console.error('Load templates error', err));
    return () => (mounted = false);
  }, []);

  const handleSaveTemplate = async (templateData) => {
    if (editingTemplate) {
      try {
        await updateCallNoteTemplate(editingTemplate._id || editingTemplate.id, templateData);
        setIsModalOpen(false);
        const data = await listCallNoteTemplates();
        setTemplates(data);
      } catch (err) { console.error(err); alert('Update failed'); }
    } else {
      try {
        await createCallNoteTemplate(templateData);
        setIsModalOpen(false);
        const data = await listCallNoteTemplates();
        setTemplates(data);
      } catch (err) { console.error(err); alert('Create failed'); }
    }
  };

  const handleCreateTemplate = () => {
    setEditingTemplate(null);
    setIsModalOpen(true);
  };

  const handleEditTemplate = (template) => {
    setEditingTemplate(template);
    setIsModalOpen(true);
  };

  

  const handleDeleteTemplate = (id) => {
    setDeleteConfirmation({ isOpen: true, id, isBulk: false });
  };

  const handleBulkDelete = () => {
    setDeleteConfirmation({ isOpen: true, id: null, isBulk: true });
  };

  const handleConfirmDelete = () => {
    (async () => {
      try {
        if (deleteConfirmation.isBulk) {
          for (const id of selectedTemplates) {
            await deleteCallNoteTemplate(id);
          }
          setSelectedTemplates([]);
        } else {
          await deleteCallNoteTemplate(deleteConfirmation.id);
        }
        const data = await listCallNoteTemplates();
        setTemplates(data);
      } catch (err) { console.error(err); alert('Delete failed'); }
      setDeleteConfirmation({ isOpen: false, id: null, isBulk: false });
    })();
  };

  const handleCancelDelete = () => {
    setDeleteConfirmation({ isOpen: false, id: null, isBulk: false });
  };

  const handleToggleSelect = (id) => {
    setSelectedTemplates(prev => 
      prev.includes(id) ? prev.filter(tid => tid !== id) : [...prev, id]
    );
  };

  const handleToggleSelectAll = (checked) => {
    if (checked) {
      setSelectedTemplates(filteredTemplates.slice(0, showCount).map(t => t.id));
    } else {
      setSelectedTemplates([]);
    }
  };

  const filteredTemplates = templates.filter(template => {
    const matchesSearch = template.title.toLowerCase().includes(searchQuery.toLowerCase());
    
    if (!selectedDate) {
      return matchesSearch;
    }
    
    // Filter by date if selectedDate is provided
    const templateDate = new Date(template.modifiedOn).toISOString().split('T')[0]; // Get YYYY-MM-DD format
    const matchesDate = templateDate === selectedDate;
    
    return matchesSearch && matchesDate;
  });

  if (templates.length === 0) {
    return (
      <>
        <CallNoteTemplatesHeader onCreateTemplate={handleCreateTemplate} />
        <CallNoteTemplatesEmptyState onCreateTemplate={handleCreateTemplate} />
        <CreateTemplateModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          onSave={handleSaveTemplate}
          template={editingTemplate}
        />
      </>
    );
  }

  return (
    <>
      <CallNoteTemplatesHeader onCreateTemplate={handleCreateTemplate} />
      
      <div className="mb-4 flex items-center justify-between gap-3">
        <div>
          {selectedTemplates.length > 0 && (
            <button
              onClick={handleBulkDelete}
              className="flex items-center gap-2 px-3 py-2 border-2 border-red-500 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg font-semibold transition-all text-sm"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
              </svg>
              Delete
            </button>
          )}
        </div>
        <div className="flex items-center gap-2">
          <span className="text-sm text-gray-600 dark:text-gray-400">Show</span>
          <select
            value={showCount}
            onChange={(e) => setShowCount(Number(e.target.value))}
            className="border border-gray-300 dark:border-gray-600 rounded-md px-3 py-2 text-sm bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
        </div>
      </div>

      <CallNoteTemplatesTable
        templates={filteredTemplates.slice(0, showCount)}
        onEdit={handleEditTemplate}
        onDelete={handleDeleteTemplate}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
        selectedTemplates={selectedTemplates}
        onToggleSelect={handleToggleSelect}
        onToggleSelectAll={handleToggleSelectAll}
      />

      <CreateTemplateModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveTemplate}
        template={editingTemplate}
      />

      <DeleteConfirmationModal
        isOpen={deleteConfirmation.isOpen}
        onClose={handleCancelDelete}
        onConfirm={handleConfirmDelete}
        count={deleteConfirmation.isBulk ? selectedTemplates.length : 1}
      />
    </>
  );
};

export default CallNoteTemplatesPage;
