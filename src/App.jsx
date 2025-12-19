import React, { useState } from 'react';
import { ResumeProvider } from './context/ResumeContext';
import PersonalInfoForm from './components/forms/PersonalInfoForm';
import ExperienceForm from './components/forms/ExperienceForm';
import EducationForm from './components/forms/EducationForm';
import ProjectForm from './components/forms/ProjectForm';
import SkillsForm from './components/forms/SkillsForm';
import AdditionalSectionsForm from './components/forms/AdditionalSectionsForm';
import ImageUploader from './components/ImageUploader';
import TemplateSwitcher from './components/TemplateSwitcher';
import ResumePreview from './components/ResumePreview';
import ExportButtons from './components/ExportButtons';

/**
 * Main App component
 * Provides the layout with form panel on left and preview on right
 * @returns {JSX.Element} - Main application component
 */
function App() {
  const [activeTab, setActiveTab] = useState('personal');

  const tabs = [
    { id: 'personal', label: 'Personal', icon: '👤' },
    { id: 'experience', label: 'Experience', icon: '💼' },
    { id: 'education', label: 'Education', icon: '🎓' },
    { id: 'projects', label: 'Projects', icon: '🚀' },
    { id: 'skills', label: 'Skills', icon: '⚡' },
    { id: 'additional', label: 'Additional', icon: '➕' },
  ];

  /**
   * Renders the active form based on selected tab
   * @returns {JSX.Element} - Active form component
   */
  const renderActiveForm = () => {
    switch (activeTab) {
      case 'personal':
        return <PersonalInfoForm />;
      case 'experience':
        return <ExperienceForm />;
      case 'education':
        return <EducationForm />;
      case 'projects':
        return <ProjectForm />;
      case 'skills':
        return <SkillsForm />;
      case 'additional':
        return <AdditionalSectionsForm />;
      default:
        return <PersonalInfoForm />;
    }
  };

  return (
    <ResumeProvider>
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
        {/* Header */}
        <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50 no-print">
          <div className="max-w-[1920px] mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-primary-600 to-primary-800 rounded-lg flex items-center justify-center">
                  <span className="text-white text-xl font-bold">R</span>
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gray-900">Resume Builder</h1>
                  <p className="text-sm text-gray-600">Create your professional resume in minutes</p>
                </div>
              </div>
              <div className="text-sm text-gray-500">
                Auto-saved ✓
              </div>
            </div>
          </div>
        </header>

        {/* Main Content */}
        <div className="max-w-[1920px] mx-auto px-6 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Left Panel - Forms */}
            <div className="space-y-6 no-print">
              {/* Template Switcher */}
              <TemplateSwitcher />

              {/* Image Uploader */}
              <ImageUploader />

              {/* Tab Navigation */}
              <div className="bg-white rounded-lg shadow-sm p-2">
                <div className="grid grid-cols-3 md:grid-cols-6 gap-2">
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                        activeTab === tab.id
                          ? 'bg-primary-600 text-white shadow-md'
                          : 'bg-gray-50 text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <div className="flex flex-col items-center gap-1">
                        <span className="text-lg">{tab.icon}</span>
                        <span className="hidden md:inline">{tab.label}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Active Form */}
              <div className="animate-fadeIn">
                {renderActiveForm()}
              </div>

              {/* Export Buttons */}
              <ExportButtons />

              {/* Footer Info */}
              <div className="bg-white rounded-lg shadow-sm p-6">
                <h3 className="font-semibold text-gray-800 mb-2">📝 How to Use</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• Fill in your information using the forms above</li>
                  <li>• Switch between tabs to add different sections</li>
                  <li>• Choose a template that suits your style</li>
                  <li>• Preview updates in real-time on the right</li>
                  <li>• Export as PDF or DOC when you're done</li>
                  <li>• Your data is automatically saved in your browser</li>
                </ul>
              </div>
            </div>

            {/* Right Panel - Preview */}
            <div className="lg:sticky lg:top-24 h-fit">
              <div className="bg-gray-200 rounded-lg p-6 shadow-inner">
                <div className="flex justify-between items-center mb-4 no-print">
                  <h2 className="text-lg font-semibold text-gray-800">Live Preview</h2>
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        const preview = document.getElementById('resume-preview');
                        if (preview) {
                          preview.style.transform = preview.style.transform === 'scale(0.8)' ? 'scale(1)' : 'scale(0.8)';
                        }
                      }}
                      className="px-3 py-1 text-sm bg-white rounded-lg hover:bg-gray-50 transition-colors"
                      title="Toggle zoom"
                    >
                      🔍
                    </button>
                  </div>
                </div>
                <div className="overflow-auto max-h-[calc(100vh-200px)] rounded-lg">
                  <div className="transform origin-top transition-transform duration-300">
                    <ResumePreview />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-200 mt-12 py-6 no-print">
          <div className="max-w-[1920px] mx-auto px-6 text-center text-sm text-gray-600">
            <p>Resume Builder • Built with React, Vite, and Tailwind CSS</p>
            <p className="mt-1">All data is stored locally in your browser</p>
          </div>
        </footer>
      </div>
    </ResumeProvider>
  );
}

export default App;

