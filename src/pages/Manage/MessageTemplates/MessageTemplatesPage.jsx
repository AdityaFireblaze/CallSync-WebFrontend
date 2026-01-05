import React, { useState, useEffect } from 'react';
import MessageTemplatesHeader from '../../../components/Manage/MessageTemplates/MessageTemplatesHeader';
import MessageTemplatesTable from '../../../components/Manage/MessageTemplates/MessageTemplatesTable';
import MessageTemplatesEmptyState from '../../../components/Manage/MessageTemplates/MessageTemplatesEmptyState';
import CreateMessageTemplateModal from '../../../components/Manage/MessageTemplates/CreateMessageTemplateModal';
import DeleteConfirmationModal from '../../../components/Manage/CallNoteTemplates/DeleteConfirmationModal';
import { listMessageTemplates, createMessageTemplate, updateMessageTemplate, deleteMessageTemplate } from '../../../api/messageTemplates';

const MessageTemplatesPage = () => {
  const [templates, setTemplates] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDate, setSelectedDate] = useState('');
  const [selectedTag, setSelectedTag] = useState('');
  const [showCount, setShowCount] = useState(25);
  const [showCreatePage, setShowCreatePage] = useState(false);
  const [editingTemplate, setEditingTemplate] = useState(null);
  const [selectedTemplates, setSelectedTemplates] = useState([]);
  const [deleteConfirmation, setDeleteConfirmation] = useState({ isOpen: false, id: null, isBulk: false });

  useEffect(() => {
    let mounted = true;
    listMessageTemplates()
      .then((data) => mounted && setTemplates(data))
      .catch((err) => console.error('Load message templates error', err));
    return () => (mounted = false);
  }, []);

  const handleSaveTemplate = async (templateData) => {
    if (editingTemplate) {
      try {
        await updateMessageTemplate(editingTemplate._id || editingTemplate.id, templateData);
        setShowCreatePage(false);
        const data = await listMessageTemplates();
        setTemplates(data);
      } catch (err) { console.error(err); alert('Update failed'); }
    } else {
      try {
        await createMessageTemplate(templateData);
        setShowCreatePage(false);
        const data = await listMessageTemplates();
        setTemplates(data);
      } catch (err) { console.error(err); alert('Create failed'); }
    }
  };

  const handleCreateTemplate = () => {
    setEditingTemplate(null);
    setShowCreatePage(true);
  };

  const handleEditTemplate = (template) => {
    setEditingTemplate(template);
    setShowCreatePage(true);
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
            await deleteMessageTemplate(id);
          }
          setSelectedTemplates([]);
        } else {
          await deleteMessageTemplate(deleteConfirmation.id);
        }
        const data = await listMessageTemplates();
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
    
    const matchesTag = !selectedTag || (template.tags && template.tags.includes(selectedTag));
    
    let matchesDate = true;
    if (selectedDate) {
      const templateDate = new Date(template.modifiedOn).toISOString().split('T')[0];
      matchesDate = templateDate === selectedDate;
    }
    
    return matchesSearch && matchesTag && matchesDate;
  });

  if (showCreatePage) {
    return (
      <CreateMessageTemplateModal
        onClose={() => setShowCreatePage(false)}
        onSave={handleSaveTemplate}
        template={editingTemplate}
      />
    );
  }

  if (templates.length === 0) {
    return (
      <>
        <MessageTemplatesHeader onCreateTemplate={handleCreateTemplate} />
        <MessageTemplatesEmptyState onCreateTemplate={handleCreateTemplate} />
      </>
    );
  }

  return (
    <>
      <MessageTemplatesHeader onCreateTemplate={handleCreateTemplate} />
      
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
            <option value={5}>5</option>
            <option value={10}>10</option>
            <option value={25}>25</option>
            <option value={50}>50</option>
            <option value={100}>100</option>
          </select>
        </div>
      </div>

      <MessageTemplatesTable
        templates={filteredTemplates.slice(0, showCount)}
        onEdit={handleEditTemplate}
        onDelete={handleDeleteTemplate}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedDate={selectedDate}
        onDateChange={setSelectedDate}
        selectedTag={selectedTag}
        onTagChange={setSelectedTag}
        selectedTemplates={selectedTemplates}
        onToggleSelect={handleToggleSelect}
        onToggleSelectAll={handleToggleSelectAll}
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

export default MessageTemplatesPage;
