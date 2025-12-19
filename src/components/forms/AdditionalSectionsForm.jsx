import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';

/**
 * AdditionalSectionsForm component for managing certifications and links
 * Allows users to add, edit, and delete certifications and external links
 * @returns {JSX.Element} - Additional sections form component
 */
const AdditionalSectionsForm = () => {
  const { state, dispatch, ACTIONS } = useResume();
  const { certifications, links } = state;

  // Certification form state
  const [certEditingIndex, setCertEditingIndex] = useState(null);
  const [certIsAdding, setCertIsAdding] = useState(false);
  const [certFormData, setCertFormData] = useState({
    name: '',
    issuer: '',
    date: '',
    credentialId: '',
  });

  // Link form state
  const [linkEditingIndex, setLinkEditingIndex] = useState(null);
  const [linkIsAdding, setLinkIsAdding] = useState(false);
  const [linkFormData, setLinkFormData] = useState({
    label: '',
    url: '',
  });

  // ===== CERTIFICATIONS HANDLERS =====

  /**
   * Handles certification input changes
   * @param {Event} e - Input change event
   */
  const handleCertChange = (e) => {
    const { name, value } = e.target;
    setCertFormData({ ...certFormData, [name]: value });
  };

  /**
   * Starts adding a new certification
   */
  const startAddCert = () => {
    setCertIsAdding(true);
    setCertEditingIndex(null);
    setCertFormData({ name: '', issuer: '', date: '', credentialId: '' });
  };

  /**
   * Starts editing a certification
   * @param {number} index - Index of the certification
   */
  const startEditCert = (index) => {
    setCertEditingIndex(index);
    setCertIsAdding(false);
    setCertFormData({ ...certifications[index] });
  };

  /**
   * Saves the certification form
   */
  const handleSaveCert = () => {
    if (certEditingIndex !== null) {
      dispatch({
        type: ACTIONS.UPDATE_CERTIFICATION,
        payload: { index: certEditingIndex, data: certFormData },
      });
    } else {
      dispatch({
        type: ACTIONS.ADD_CERTIFICATION,
        payload: { ...certFormData, id: Date.now().toString() },
      });
    }
    setCertIsAdding(false);
    setCertEditingIndex(null);
  };

  /**
   * Cancels certification form
   */
  const handleCancelCert = () => {
    setCertIsAdding(false);
    setCertEditingIndex(null);
  };

  /**
   * Deletes a certification
   * @param {number} index - Index of the certification to delete
   */
  const handleDeleteCert = (index) => {
    if (window.confirm('Are you sure you want to delete this certification?')) {
      dispatch({
        type: ACTIONS.DELETE_CERTIFICATION,
        payload: index,
      });
      if (certEditingIndex === index) {
        setCertEditingIndex(null);
        setCertIsAdding(false);
      }
    }
  };

  // ===== LINKS HANDLERS =====

  /**
   * Handles link input changes
   * @param {Event} e - Input change event
   */
  const handleLinkChange = (e) => {
    const { name, value } = e.target;
    setLinkFormData({ ...linkFormData, [name]: value });
  };

  /**
   * Starts adding a new link
   */
  const startAddLink = () => {
    setLinkIsAdding(true);
    setLinkEditingIndex(null);
    setLinkFormData({ label: '', url: '' });
  };

  /**
   * Starts editing a link
   * @param {number} index - Index of the link
   */
  const startEditLink = (index) => {
    setLinkEditingIndex(index);
    setLinkIsAdding(false);
    setLinkFormData({ ...links[index] });
  };

  /**
   * Saves the link form
   */
  const handleSaveLink = () => {
    if (linkEditingIndex !== null) {
      dispatch({
        type: ACTIONS.UPDATE_LINK,
        payload: { index: linkEditingIndex, data: linkFormData },
      });
    } else {
      dispatch({
        type: ACTIONS.ADD_LINK,
        payload: { ...linkFormData, id: Date.now().toString() },
      });
    }
    setLinkIsAdding(false);
    setLinkEditingIndex(null);
  };

  /**
   * Cancels link form
   */
  const handleCancelLink = () => {
    setLinkIsAdding(false);
    setLinkEditingIndex(null);
  };

  /**
   * Deletes a link
   * @param {number} index - Index of the link to delete
   */
  const handleDeleteLink = (index) => {
    if (window.confirm('Are you sure you want to delete this link?')) {
      dispatch({
        type: ACTIONS.DELETE_LINK,
        payload: index,
      });
      if (linkEditingIndex === index) {
        setLinkEditingIndex(null);
        setLinkIsAdding(false);
      }
    }
  };

  return (
    <div className="space-y-6">
      {/* CERTIFICATIONS SECTION */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold text-gray-800">Certifications</h2>
          {!certIsAdding && certEditingIndex === null && (
            <button
              onClick={startAddCert}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              + Add Certification
            </button>
          )}
        </div>

        {/* List of certifications */}
        {!certIsAdding && certEditingIndex === null && (
          <div className="space-y-3">
            {certifications.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No certifications added yet.</p>
            ) : (
              certifications.map((cert, index) => (
                <div key={cert.id || index} className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-colors">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">{cert.name}</h3>
                      <p className="text-gray-600">{cert.issuer}</p>
                      <p className="text-sm text-gray-500">
                        {cert.date}
                        {cert.credentialId && ` • ID: ${cert.credentialId}`}
                      </p>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => startEditCert(index)}
                        className="px-3 py-1 text-sm text-primary-600 hover:bg-primary-50 rounded transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteCert(index)}
                        className="px-3 py-1 text-sm text-red-600 hover:bg-red-50 rounded transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Certification form */}
        {(certIsAdding || certEditingIndex !== null) && (
          <div className="space-y-4 border-t pt-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Certification Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={certFormData.name}
                  onChange={handleCertChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="AWS Certified Solutions Architect"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Issuing Organization *
                </label>
                <input
                  type="text"
                  name="issuer"
                  value={certFormData.issuer}
                  onChange={handleCertChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="Amazon Web Services"
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date Obtained *
                </label>
                <input
                  type="month"
                  name="date"
                  value={certFormData.date}
                  onChange={handleCertChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                />
              </div>

              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Credential ID (Optional)
                </label>
                <input
                  type="text"
                  name="credentialId"
                  value={certFormData.credentialId}
                  onChange={handleCertChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="ABC123XYZ"
                />
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                onClick={handleSaveCert}
                className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                {certEditingIndex !== null ? 'Update' : 'Add'} Certification
              </button>
              <button
                onClick={handleCancelCert}
                className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>

      {/* LINKS SECTION */}
      <div className="bg-white rounded-lg shadow-sm p-6">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-semibold text-gray-800">Links</h2>
          {!linkIsAdding && linkEditingIndex === null && (
            <button
              onClick={startAddLink}
              className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              + Add Link
            </button>
          )}
        </div>

        {/* List of links */}
        {!linkIsAdding && linkEditingIndex === null && (
          <div className="space-y-3">
            {links.length === 0 ? (
              <p className="text-gray-500 text-center py-4">No links added yet.</p>
            ) : (
              links.map((link, index) => (
                <div key={link.id || index} className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-colors">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-800">{link.label}</h3>
                      <a
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary-600 hover:underline text-sm break-all"
                      >
                        {link.url}
                      </a>
                    </div>
                    <div className="flex gap-2">
                      <button
                        onClick={() => startEditLink(index)}
                        className="px-3 py-1 text-sm text-primary-600 hover:bg-primary-50 rounded transition-colors"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDeleteLink(index)}
                        className="px-3 py-1 text-sm text-red-600 hover:bg-red-50 rounded transition-colors"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Link form */}
        {(linkIsAdding || linkEditingIndex !== null) && (
          <div className="space-y-4 border-t pt-4">
            <div className="grid grid-cols-1 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Label *
                </label>
                <input
                  type="text"
                  name="label"
                  value={linkFormData.label}
                  onChange={handleLinkChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="LinkedIn, GitHub, Portfolio, etc."
                  required
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  URL *
                </label>
                <input
                  type="url"
                  name="url"
                  value={linkFormData.url}
                  onChange={handleLinkChange}
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="https://linkedin.com/in/username"
                  required
                />
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                onClick={handleSaveLink}
                className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                {linkEditingIndex !== null ? 'Update' : 'Add'} Link
              </button>
              <button
                onClick={handleCancelLink}
                className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdditionalSectionsForm;

