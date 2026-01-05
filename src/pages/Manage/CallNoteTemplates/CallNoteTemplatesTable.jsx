import React from 'react';
import CallNoteTemplatesTableHeader from './CallNoteTemplatesTableHeader';
import CallNoteTemplatesTableRow from './CallNoteTemplatesTableRow';

const CallNoteTemplatesTable = ({ templates, onEdit, onDelete, searchQuery, onSearchChange, selectedDate, onDateChange, selectedTemplates = [], onToggleSelect, onToggleSelectAll }) => {
  const allSelected = templates.length > 0 && templates.every(t => selectedTemplates.includes(t.id));
  
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
      <table className="min-w-full">
        <CallNoteTemplatesTableHeader 
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
          selectedDate={selectedDate}
          onDateChange={onDateChange}
          allSelected={allSelected}
          onToggleSelectAll={onToggleSelectAll}
        />
        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
          {templates.map((template) => (
            <CallNoteTemplatesTableRow
              key={template.id}
              template={template}
              onEdit={onEdit}
              onDelete={onDelete}
              isSelected={selectedTemplates.includes(template.id)}
              onToggleSelect={onToggleSelect}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default CallNoteTemplatesTable;
