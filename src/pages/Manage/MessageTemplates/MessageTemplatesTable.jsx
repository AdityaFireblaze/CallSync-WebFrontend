import React from 'react';
import MessageTemplatesTableHeader from './MessageTemplatesTableHeader';
import MessageTemplatesTableRow from './MessageTemplatesTableRow';

const MessageTemplatesTable = ({ 
  templates, 
  onEdit, 
  onDelete, 
  searchQuery, 
  onSearchChange, 
  selectedDate, 
  onDateChange,
  selectedTag,
  onTagChange,
  selectedTemplates = [], 
  onToggleSelect, 
  onToggleSelectAll 
}) => {
  const allSelected = templates.length > 0 && templates.every(t => selectedTemplates.includes(t.id));
  
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
      <table className="min-w-full">
        <MessageTemplatesTableHeader 
          searchQuery={searchQuery}
          onSearchChange={onSearchChange}
          selectedDate={selectedDate}
          onDateChange={onDateChange}
          selectedTag={selectedTag}
          onTagChange={onTagChange}
          allSelected={allSelected}
          onToggleSelectAll={onToggleSelectAll}
        />
        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
          {templates.map((template) => (
            <MessageTemplatesTableRow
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

export default MessageTemplatesTable;
