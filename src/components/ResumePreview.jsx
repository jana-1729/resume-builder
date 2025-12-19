import React from 'react';
import { useResume } from '../context/ResumeContext';
import ModernTemplate from './templates/ModernTemplate';
import ClassicTemplate from './templates/ClassicTemplate';
import MinimalTemplate from './templates/MinimalTemplate';

/**
 * ResumePreview component that displays the selected template with current data
 * @returns {JSX.Element} - Resume preview component
 */
const ResumePreview = () => {
  const { state } = useResume();
  const { template } = state;

  /**
   * Renders the appropriate template based on selection
   * @returns {JSX.Element} - Selected template component
   */
  const renderTemplate = () => {
    switch (template) {
      case 'modern':
        return <ModernTemplate data={state} />;
      case 'classic':
        return <ClassicTemplate data={state} />;
      case 'minimal':
        return <MinimalTemplate data={state} />;
      default:
        return <ModernTemplate data={state} />;
    }
  };

  return (
    <div 
      id="resume-preview" 
      className="bg-white shadow-2xl rounded-lg overflow-hidden"
      style={{
        width: '210mm',
        minHeight: '297mm',
        maxWidth: '100%',
      }}
    >
      {renderTemplate()}
    </div>
  );
};

export default ResumePreview;

