import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';

/**
 * ExperienceForm component for managing work experience entries
 * Allows users to add, edit, and delete work experience
 * @returns {JSX.Element} - Experience form component
 */
const ExperienceForm = () => {
  const { state, dispatch, ACTIONS } = useResume();
  const { experience } = state;

  // State for the form being edited (null = new entry, index = editing existing)
  const [editingIndex, setEditingIndex] = useState(null);
  const [isAdding, setIsAdding] = useState(false);

  // Form state
  const [formData, setFormData] = useState({
    company: '',
    position: '',
    location: '',
    startDate: '',
    endDate: '',
    current: false,
    description: '',
    highlights: [''],
  });

  /**
   * Handles input changes in the form
   * @param {Event} e - Input change event
   */
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  /**
   * Handles changes to highlight items
   * @param {number} index - Index of the highlight
   * @param {string} value - New value
   */
  const handleHighlightChange = (index, value) => {
    const newHighlights = [...formData.highlights];
    newHighlights[index] = value;
    setFormData({ ...formData, highlights: newHighlights });
  };

  /**
   * Adds a new highlight field
   */
  const addHighlight = () => {
    setFormData({ ...formData, highlights: [...formData.highlights, ''] });
  };

  /**
   * Removes a highlight field
   * @param {number} index - Index of the highlight to remove
   */
  const removeHighlight = (index) => {
    const newHighlights = formData.highlights.filter((_, i) => i !== index);
    setFormData({ ...formData, highlights: newHighlights });
  };

  /**
   * Starts editing an existing experience entry
   * @param {number} index - Index of the experience to edit
   */
  const startEdit = (index) => {
    setEditingIndex(index);
    setIsAdding(false);
    setFormData({ ...experience[index] });
  };

  /**
   * Starts adding a new experience entry
   */
  const startAdd = () => {
    setIsAdding(true);
    setEditingIndex(null);
    setFormData({
      company: '',
      position: '',
      location: '',
      startDate: '',
      endDate: '',
      current: false,
      description: '',
      highlights: [''],
    });
  };

  /**
   * Saves the current form (add or update)
   */
  const handleSave = () => {
    // Filter out empty highlights
    const cleanedData = {
      ...formData,
      highlights: formData.highlights.filter(h => h.trim() !== ''),
    };

    if (editingIndex !== null) {
      // Update existing
      dispatch({
        type: ACTIONS.UPDATE_EXPERIENCE,
        payload: { index: editingIndex, data: cleanedData },
      });
    } else {
      // Add new
      dispatch({
        type: ACTIONS.ADD_EXPERIENCE,
        payload: { ...cleanedData, id: Date.now().toString() },
      });
    }

    // Reset form
    setIsAdding(false);
    setEditingIndex(null);
  };

  /**
   * Cancels the current edit/add operation
   */
  const handleCancel = () => {
    setIsAdding(false);
    setEditingIndex(null);
  };

  /**
   * Deletes an experience entry
   * @param {number} index - Index of the experience to delete
   */
  const handleDelete = (index) => {
    if (window.confirm('Are you sure you want to delete this experience?')) {
      dispatch({
        type: ACTIONS.DELETE_EXPERIENCE,
        payload: index,
      });
      if (editingIndex === index) {
        setEditingIndex(null);
        setIsAdding(false);
      }
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-semibold text-gray-800">Work Experience</h2>
        {!isAdding && editingIndex === null && (
          <button
            onClick={startAdd}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            + Add Experience
          </button>
        )}
      </div>

      {/* List of existing experiences */}
      {!isAdding && editingIndex === null && (
        <div className="space-y-3">
          {experience.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No experience added yet. Click "Add Experience" to get started.</p>
          ) : (
            experience.map((exp, index) => (
              <div key={exp.id || index} className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-colors">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{exp.position}</h3>
                    <p className="text-gray-600">{exp.company}</p>
                    <p className="text-sm text-gray-500">
                      {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => startEdit(index)}
                      className="px-3 py-1 text-sm text-primary-600 hover:bg-primary-50 rounded transition-colors"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(index)}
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

      {/* Form for adding/editing */}
      {(isAdding || editingIndex !== null) && (
        <div className="space-y-4 border-t pt-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Company *
              </label>
              <input
                type="text"
                name="company"
                value={formData.company}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Tech Corp"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Position *
              </label>
              <input
                type="text"
                name="position"
                value={formData.position}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Senior Software Engineer"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Location
              </label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="San Francisco, CA"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Date *
              </label>
              <input
                type="month"
                name="startDate"
                value={formData.startDate}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                End Date
              </label>
              <input
                type="month"
                name="endDate"
                value={formData.endDate}
                onChange={handleChange}
                disabled={formData.current}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent disabled:bg-gray-100"
              />
            </div>

            <div className="flex items-center">
              <input
                type="checkbox"
                id="current"
                name="current"
                checked={formData.current}
                onChange={handleChange}
                className="w-4 h-4 text-primary-600 border-gray-300 rounded focus:ring-primary-500"
              />
              <label htmlFor="current" className="ml-2 text-sm text-gray-700">
                I currently work here
              </label>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
              placeholder="Brief description of your role and responsibilities..."
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Key Highlights / Achievements
            </label>
            {formData.highlights.map((highlight, index) => (
              <div key={index} className="flex gap-2 mb-2">
                <input
                  type="text"
                  value={highlight}
                  onChange={(e) => handleHighlightChange(index, e.target.value)}
                  className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  placeholder="e.g., Increased performance by 40%"
                />
                {formData.highlights.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeHighlight(index)}
                    className="px-3 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                  >
                    Remove
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={addHighlight}
              className="text-sm text-primary-600 hover:text-primary-700 mt-1"
            >
              + Add Highlight
            </button>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              onClick={handleSave}
              className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              {editingIndex !== null ? 'Update' : 'Add'} Experience
            </button>
            <button
              onClick={handleCancel}
              className="px-6 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default ExperienceForm;

