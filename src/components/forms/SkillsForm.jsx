import React, { useState } from 'react';
import { useResume } from '../../context/ResumeContext';

/**
 * SkillsForm component for managing skills
 * Allows users to add and remove skills
 * @returns {JSX.Element} - Skills form component
 */
const SkillsForm = () => {
  const { state, dispatch, ACTIONS } = useResume();
  const { skills } = state;

  const [skillInput, setSkillInput] = useState('');

  /**
   * Adds a new skill to the list
   */
  const addSkill = () => {
    if (skillInput.trim() !== '') {
      dispatch({
        type: ACTIONS.SET_SKILLS,
        payload: [...skills, skillInput.trim()],
      });
      setSkillInput('');
    }
  };

  /**
   * Removes a skill from the list
   * @param {number} index - Index of the skill to remove
   */
  const removeSkill = (index) => {
    dispatch({
      type: ACTIONS.SET_SKILLS,
      payload: skills.filter((_, i) => i !== index),
    });
  };

  /**
   * Handles Enter key press in skill input
   * @param {KeyboardEvent} e - Keyboard event
   */
  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      addSkill();
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Skills</h2>

      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Add Skills
          </label>
          <div className="flex gap-2">
            <input
              type="text"
              value={skillInput}
              onChange={(e) => setSkillInput(e.target.value)}
              onKeyPress={handleKeyPress}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-transparent"
              placeholder="e.g., JavaScript, React, Node.js"
            />
            <button
              onClick={addSkill}
              className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
            >
              Add
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            Press Enter or click Add to include a skill
          </p>
        </div>

        {/* Skills display */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Your Skills ({skills.length})
          </label>
          {skills.length === 0 ? (
            <p className="text-gray-500 text-center py-4 border border-dashed border-gray-300 rounded-lg">
              No skills added yet. Add your skills above.
            </p>
          ) : (
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="inline-flex items-center gap-2 bg-primary-100 text-primary-700 px-3 py-2 rounded-lg text-sm font-medium"
                >
                  {skill}
                  <button
                    onClick={() => removeSkill(index)}
                    className="text-primary-700 hover:text-primary-900 font-bold"
                    title="Remove skill"
                  >
                    ×
                  </button>
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SkillsForm;

