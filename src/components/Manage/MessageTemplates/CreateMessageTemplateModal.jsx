import React, { useState, useEffect } from 'react';

const CreateMessageTemplateModal = ({ onClose, onSave, template = null }) => {
  const [templateTitle, setTemplateTitle] = useState(template?.title || '');
  const [tags, setTags] = useState(template?.tags || []);
  const [tagInput, setTagInput] = useState('');
  const [blocks, setBlocks] = useState([{ id: 1, title: '', instruction: '', description: '' }]);
  const [activeBlock, setActiveBlock] = useState(1);
  const [files, setFiles] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const dynamicValues = [
    { key: '{{client_name}}', description: 'Name of client' },
    { key: '{{client_number}}', description: 'Contact number of client' },
    { key: '{{emp_name}}', description: 'Name of employee' },
    { key: '{{emp_number}}', description: 'Contact number of employee' },
    { key: '{{today_date}}', description: "Today's date(e.g 12/12/2023)" },
    { key: '{{today_day}}', description: "Today's day(e.g Monday)" },
    { key: '{{tomorrow_date}}', description: "Tomorrow's date" },
  ];

  useEffect(() => {
    if (template) {
      setTemplateTitle(template.title || '');
      setTags(template.tags || []);
      setBlocks(template.blocks || [{ id: 1, title: '', instruction: '', description: '' }]);
    } else {
      setTemplateTitle('');
      setTags([]);
      setBlocks([{ id: 1, title: '', instruction: '', description: '' }]);
      setActiveBlock(1);
    }
  }, [template]);

  const handleAddTag = (e) => {
    if (e.key === 'Enter' && tagInput.trim() && !tags.includes(tagInput.trim())) {
      setTags([...tags, tagInput.trim()]);
      setTagInput('');
    }
  };

  const handleRemoveTag = (tagToRemove) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  const handleAddBlock = () => {
    const newBlock = { id: Date.now(), title: '', instruction: '', description: '' };
    setBlocks([...blocks, newBlock]);
    setActiveBlock(newBlock.id);
  };

  const handleBlockChange = (field, value) => {
    setBlocks(blocks.map(block => 
      block.id === activeBlock ? { ...block, [field]: value } : block
    ));
  };

  const handleFileUpload = (e) => {
    const selectedFiles = Array.from(e.target.files);
    setFiles([...files, ...selectedFiles]);
  };

  const handleRemoveFile = (index) => {
    setFiles(files.filter((_, i) => i !== index));
  };

  const insertDynamicValue = (value) => {
    const activeBlockData = blocks.find(b => b.id === activeBlock);
    if (activeBlockData) {
      handleBlockChange('description', activeBlockData.description + value);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const content = blocks.map(b => b.description).join('\n\n');
    onSave({ title: templateTitle, content, tags, blocks, files });
  };

  const activeBlockData = blocks.find(b => b.id === activeBlock) || blocks[0];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="w-full">
        {/* Header */}
        <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-gray-800 dark:text-white">
            {template ? 'Edit Message Template' : 'Create Message Template'}
          </h2>
          <button
            onClick={onClose}
            className="flex items-center gap-2 px-4 py-2 border border-blue-500 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg font-medium transition-all"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back
          </button>
        </div>

        <form onSubmit={handleSubmit} className="flex-1 overflow-hidden flex flex-col">
          {/* Top Fields */}
          <div className="px-6 py-4 border-b border-gray-200 dark:border-gray-700 flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Template Title <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                value={templateTitle}
                onChange={(e) => setTemplateTitle(e.target.value)}
                placeholder="Enter Template Title"
                className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400"
                required
              />
            </div>
            <div className="w-96">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Add Tag(s)
              </label>
              <input
                type="text"
                value={tagInput}
                onChange={(e) => setTagInput(e.target.value)}
                onKeyPress={handleAddTag}
                placeholder="Type and press Enter to add a tag"
                className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400"
              />
              {tags.length > 0 && (
                <div className="flex flex-wrap gap-2 mt-2">
                  {tags.map((tag, index) => (
                    <span key={index} className="px-3 py-1 bg-blue-100 dark:bg-blue-900 text-blue-800 dark:text-blue-200 rounded-full text-sm flex items-center gap-2">
                      {tag}
                      <button type="button" onClick={() => handleRemoveTag(tag)} className="hover:text-blue-600">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                        </svg>
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 flex overflow-hidden">
            {/* Left Sidebar - Blocks */}
            {isSidebarOpen && (
              <div className="w-64 border-r border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 p-4 overflow-y-auto">
                <button
                  type="button"
                  onClick={() => setIsSidebarOpen(false)}
                  className="w-full flex items-center gap-2 px-3 py-2 text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg mb-4"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </button>
                <button
                  type="button"
                  onClick={handleAddBlock}
                  className="w-full flex items-center gap-2 px-3 py-2 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg mb-4 font-medium"
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  Add Block
                </button>
                <div className="space-y-2">
                  {blocks.map((block, index) => (
                    <button
                      key={block.id}
                      type="button"
                      onClick={() => setActiveBlock(block.id)}
                      className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-left ${
                        activeBlock === block.id
                          ? 'bg-blue-100 dark:bg-blue-900 text-blue-700 dark:text-blue-200'
                          : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800'
                      }`}
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      {block.title || `Untitled ${index + 1}`}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Toggle Sidebar Button when closed */}
            {!isSidebarOpen && (
              <button
                type="button"
                onClick={() => setIsSidebarOpen(true)}
                className="w-10 flex items-center justify-center border-r border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
              >
                <svg className="w-5 h-5 text-gray-600 dark:text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            )}

            {/* Center - Form Fields */}
            <div className="flex-1 p-6 overflow-y-auto">
              <div className="max-w-3xl">
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Title <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={activeBlockData.title}
                    onChange={(e) => handleBlockChange('title', e.target.value)}
                    placeholder="Enter Block Title"
                    className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Instruction
                  </label>
                  <input
                    type="text"
                    value={activeBlockData.instruction}
                    onChange={(e) => handleBlockChange('instruction', e.target.value)}
                    placeholder="Enter Instruction"
                    className="w-full px-4 py-2.5 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                    Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={activeBlockData.description}
                    onChange={(e) => handleBlockChange('description', e.target.value)}
                    placeholder="e.g.&#10;Hi {{client_name}},&#10;&#10;Hope you're doing well!&#10;&#10;Thank you for reaching out to us..."
                    rows={12}
                    className="w-full px-4 py-3 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 resize-none bg-white dark:bg-gray-700 text-gray-900 dark:text-white"
                  />
                  <div className="flex items-start justify-between mt-2">
                    <p className="text-xs text-gray-500 dark:text-gray-400 flex items-start gap-2">
                      <svg className="w-4 h-4 text-blue-500 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                      </svg>
                      <span>
                        You can use dynamic values for the description by simply clicking on the dynamic value to add it to your message template. <a href="#" className="text-blue-500 hover:text-blue-600 font-medium">Read more.</a>
                      </span>
                    </p>
                    <span className="text-xs text-gray-400 dark:text-gray-500">{activeBlockData.description.length}/1500</span>
                  </div>
                </div>

                {/* File Upload */}
                <div className="mb-6">
                  <label className="flex items-center gap-2 px-4 py-2.5 border-2 border-dashed border-blue-300 dark:border-blue-700 text-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg font-medium cursor-pointer transition-all w-fit">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                    Upload File(s)
                    <input type="file" multiple accept=".pdf,.jpg,.jpeg,.png" onChange={handleFileUpload} className="hidden" />
                  </label>
                  {files.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {files.map((file, index) => (
                        <div key={index} className="flex items-center justify-between px-3 py-2 bg-gray-50 dark:bg-gray-700 rounded-lg">
                          <span className="text-sm text-gray-700 dark:text-gray-300">{file.name}</span>
                          <button type="button" onClick={() => handleRemoveFile(index)} className="text-red-500 hover:text-red-700">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                            </svg>
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="mt-3 p-3 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700">
                    <p className="text-xs font-semibold text-gray-700 dark:text-gray-300 mb-1">NOTE:</p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      1. You can upload up to <strong>5 files</strong>, each upto <strong>5MB</strong> in size, with <strong>PDF, JPG, JPEG</strong> and <strong>PNG</strong> formats only.
                    </p>
                    <p className="text-xs text-gray-600 dark:text-gray-400">
                      2. Employees can download these files from Callyzer Biz mobile app and attach them when sending messages to clients.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Sidebar - Dynamic Values */}
            <div className="w-80 border-l border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 p-4 overflow-y-auto">
              <h3 className="text-lg font-semibold text-gray-800 dark:text-white mb-4">Dynamic Values</h3>
              <div className="space-y-2">
                {dynamicValues.map((item, index) => (
                  <button
                    key={index}
                    type="button"
                    onClick={() => insertDynamicValue(item.key)}
                    className="w-full text-left px-3 py-2.5 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-lg transition-colors"
                  >
                    <div className="text-sm font-medium text-blue-500 mb-0.5">{item.key}</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">{item.description}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Footer Buttons */}
          <div className="px-6 py-4 border-t border-gray-200 dark:border-gray-700 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-6 py-2.5 bg-gray-600 hover:bg-gray-700 text-white rounded-lg font-medium transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-medium transition-colors"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateMessageTemplateModal;
