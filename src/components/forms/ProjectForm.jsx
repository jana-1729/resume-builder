import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';

/**
 * ProjectForm component for managing project entries
 * Allows users to add, edit, and delete projects
 * @returns {JSX.Element} - Project form component
 */
const ProjectForm = () => {
  const { state, dispatch, ACTIONS } = useResume();
  const { projects } = state;

  const [editingIndex, setEditingIndex] = useState(null);
  const [isAdding, setIsAdding] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    role: '',
    date: '',
    description: '',
    technologies: [],
    link: '',
  });

  // State for technology input
  const [techInput, setTechInput] = useState('');

  /**
   * Handles input changes
   * @param {Event} e - Input change event
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  /**
   * Adds a technology to the list
   */
  const addTechnology = () => {
    if (techInput.trim() !== '') {
      setFormData({
        ...formData,
        technologies: [...formData.technologies, techInput.trim()],
      });
      setTechInput('');
    }
  };

  /**
   * Removes a technology from the list
   * @param {number} index - Index of the technology to remove
   */
  const removeTechnology = (index) => {
    setFormData({
      ...formData,
      technologies: formData.technologies.filter((_, i) => i !== index),
    });
  };

  /**
   * Handles Enter key press in technology input
   * @param {KeyboardEvent} e - Keyboard event
   */
  const handleTechKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addTechnology();
    }
  };

  /**
   * Starts editing an existing entry
   * @param {number} index - Index of the project
   */
  const startEdit = (index) => {
    setEditingIndex(index);
    setIsAdding(false);
    setFormData({ ...projects[index] });
  };

  /**
   * Starts adding a new entry
   */
  const startAdd = () => {
    setIsAdding(true);
    setEditingIndex(null);
    setFormData({
      name: '',
      role: '',
      date: '',
      description: '',
      technologies: [],
      link: '',
    });
  };

  /**
   * Saves the current form
   */
  const handleSave = () => {
    if (editingIndex !== null) {
      dispatch({
        type: ACTIONS.UPDATE_PROJECT,
        payload: { index: editingIndex, data: formData },
      });
    } else {
      dispatch({
        type: ACTIONS.ADD_PROJECT,
        payload: { ...formData, id: Date.now().toString() },
      });
    }
    setIsAdding(false);
    setEditingIndex(null);
  };

  /**
   * Cancels the current operation
   */
  const handleCancel = () => {
    setIsAdding(false);
    setEditingIndex(null);
  };

  /**
   * Deletes a project entry
   * @param {number} index - Index of the entry to delete
   */
  const handleDelete = (index) => {
    if (window.confirm('Are you sure you want to delete this project?')) {
      dispatch({
        type: ACTIONS.DELETE_PROJECT,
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
        <h2 className="text-2xl font-semibold text-gray-800">Projects</h2>
        {!isAdding && editingIndex === null && (
          <button
            onClick={startAdd}
            className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            + Add Project
          </button>
        )}
      </div>

      {/* List of existing projects */}
      {!isAdding && editingIndex === null && (
        <div className="space-y-3">
          {projects.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No projects added yet. Click "Add Project" to get started.</p>
          ) : (
            projects.map((project, index) => (
              <div key={project.id || index} className="border border-gray-200 rounded-lg p-4 hover:border-primary-300 transition-colors">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-800">{project.name}</h3>
                    <p className="text-gray-600">{project.role} • {project.date}</p>
                    <div className="flex flex-wrap gap-1 mt-2">
                      {project.technologies.slice(0, 3).map((tech, i) => (
                        <span key={i} className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded">
                          {tech}
                        </span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="text-xs text-gray-500">+{project.technologies.length - 3} more</span>
                      )}
                    </div>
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
                Project Name *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="E-Commerce Platform"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Your Role *
              </label>
              <input
                type="text"
                name="role"
                value={formData.role}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="Lead Developer"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Date / Year *
              </label>
              <input
                type="text"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="2023"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Project Link (Optional)
              </label>
              <input
                type="url"
                name="link"
                value={formData.link}
                onChange={handleChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="https://github.com/username/project"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Description *
            </label>
            <textarea
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent resize-none"
              placeholder="Brief description of the project, your contributions, and impact..."
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Technologies Used
            </label>
            <div className="flex gap-2 mb-2">
              <input
                type="text"
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                onKeyPress={handleTechKeyPress}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                placeholder="e.g., React, Node.js, MongoDB"
              />
              <button
                type="button"
                onClick={addTechnology}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
              >
                Add
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {formData.technologies.map((tech, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-1 bg-primary-100 text-primary-700 px-3 py-1 rounded-full text-sm"
                >
                  {tech}
                  <button
                    type="button"
                    onClick={() => removeTechnology(index)}
                    className="text-primary-700 hover:text-primary-900"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-3 pt-4">
            <button
              onClick={handleSave}
              className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              {editingIndex !== null ? 'Update' : 'Add'} Project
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

export default ProjectForm;

