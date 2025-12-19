import React from 'react';
import { useResume } from '../context/ResumeContext';

/**
 * TemplateSwitcher component for selecting resume templates
 * Allows users to switch between different template designs
 * @returns {JSX.Element} - Template switcher component
 */
const TemplateSwitcher = () => {
  const { state, dispatch, ACTIONS } = useResume();
  const { template } = state;

  const templates = [
    {
      id: 'modern',
      name: 'Modern',
      description: 'Colorful and contemporary design with sidebar',
      preview: '🎨',
    },
    {
      id: 'classic',
      name: 'Classic',
      description: 'Traditional and professional layout',
      preview: '📄',
    },
    {
      id: 'minimal',
      name: 'Minimal',
      description: 'Clean and simple design',
      preview: '✨',
    },
  ];

  /**
   * Handles template selection
   * @param {string} templateId - ID of the selected template
   */
  const handleTemplateChange = (templateId) => {
    dispatch({
      type: ACTIONS.SET_TEMPLATE,
      payload: templateId,
    });
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Choose Template</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {templates.map((tmpl) => (
          <button
            key={tmpl.id}
            onClick={() => handleTemplateChange(tmpl.id)}
            className={`p-4 border-2 rounded-lg text-left transition-all ${
              template === tmpl.id
                ? 'border-primary-600 bg-primary-50 shadow-md'
                : 'border-gray-200 hover:border-primary-300 hover:shadow'
            }`}
          >
            <div className="text-4xl mb-2">{tmpl.preview}</div>
            <h3 className="font-semibold text-gray-800 mb-1">{tmpl.name}</h3>
            <p className="text-xs text-gray-600">{tmpl.description}</p>
            {template === tmpl.id && (
              <div className="mt-2 text-xs text-primary-600 font-medium">
                ✓ Currently selected
              </div>
            )}
          </button>
        ))}
      </div>

      <p className="text-xs text-gray-500 mt-4">
        Your data will be preserved when switching templates
      </p>
    </div>
  );
};

export default TemplateSwitcher;

