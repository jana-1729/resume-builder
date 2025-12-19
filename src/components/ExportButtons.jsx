import React, { useState } from 'react';
import { useResume } from '../context/ResumeContext';
import { exportToPDF, exportToDOC, printResume } from '../utils/exportUtils';

/**
 * ExportButtons component for exporting resume in different formats
 * Provides buttons to download as PDF, DOC, or print
 * @returns {JSX.Element} - Export buttons component
 */
const ExportButtons = () => {
  const { state } = useResume();
  const [isExporting, setIsExporting] = useState(false);

  /**
   * Handles PDF export
   */
  const handlePDFExport = async () => {
    setIsExporting(true);
    try {
      const filename = state.personalInfo.fullName.replace(/\s+/g, '_') || 'resume';
      await exportToPDF(filename);
    } finally {
      setIsExporting(false);
    }
  };

  /**
   * Handles DOC export
   */
  const handleDOCExport = async () => {
    setIsExporting(true);
    try {
      const filename = state.personalInfo.fullName.replace(/\s+/g, '_') || 'resume';
      await exportToDOC(state, filename);
    } finally {
      setIsExporting(false);
    }
  };

  /**
   * Handles print
   */
  const handlePrint = () => {
    printResume();
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Export Resume</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* PDF Export */}
        <button
          onClick={handlePDFExport}
          disabled={isExporting}
          className="flex flex-col items-center justify-center p-6 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg
            className="w-12 h-12 text-red-600 mb-2"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18.5,9L13,3.5L13.5,9H18.5M6,20V4H11V10H18V20H6Z" />
          </svg>
          <span className="font-semibold text-gray-800">Download PDF</span>
          <span className="text-xs text-gray-500 mt-1">Best for sharing</span>
        </button>

        {/* DOC Export */}
        <button
          onClick={handleDOCExport}
          disabled={isExporting}
          className="flex flex-col items-center justify-center p-6 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg
            className="w-12 h-12 text-blue-600 mb-2"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M14,2H6A2,2 0 0,0 4,4V20A2,2 0 0,0 6,22H18A2,2 0 0,0 20,20V8L14,2M18.5,9L13,3.5L13.5,9H18.5M6,20V4H11V10H18V20H6M13,14V12H7V14H13M17,18V16H7V18H17Z" />
          </svg>
          <span className="font-semibold text-gray-800">Download DOC</span>
          <span className="text-xs text-gray-500 mt-1">Editable format</span>
        </button>

        {/* Print */}
        <button
          onClick={handlePrint}
          disabled={isExporting}
          className="flex flex-col items-center justify-center p-6 border-2 border-gray-200 rounded-lg hover:border-primary-500 hover:bg-primary-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <svg
            className="w-12 h-12 text-gray-600 mb-2"
            fill="currentColor"
            viewBox="0 0 24 24"
          >
            <path d="M18,3H6V7H18M19,12A1,1 0 0,1 18,11A1,1 0 0,1 19,10A1,1 0 0,1 20,11A1,1 0 0,1 19,12M16,19H8V14H16M19,8H5A3,3 0 0,0 2,11V17H6V21H18V17H22V11A3,3 0 0,0 19,8Z" />
          </svg>
          <span className="font-semibold text-gray-800">Print</span>
          <span className="text-xs text-gray-500 mt-1">Print directly</span>
        </button>
      </div>

      {isExporting && (
        <div className="mt-4 text-center text-sm text-primary-600">
          Exporting your resume...
        </div>
      )}

      <div className="mt-4 p-4 bg-blue-50 rounded-lg">
        <p className="text-sm text-blue-800">
          <strong>💡 Tip:</strong> PDF format is recommended for job applications. 
          DOC format allows further editing in Microsoft Word.
        </p>
      </div>
    </div>
  );
};

export default ExportButtons;

