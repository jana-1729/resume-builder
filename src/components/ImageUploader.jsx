import React, { useRef } from 'react';
import { useResume } from '../context/ResumeContext';

/**
 * ImageUploader component for uploading and managing profile picture
 * Converts uploaded image to base64 and stores it in context
 * @returns {JSX.Element} - Image uploader component
 */
const ImageUploader = () => {
  const { state, dispatch, ACTIONS } = useResume();
  const { profileImage } = state;
  const fileInputRef = useRef(null);

  /**
   * Handles file selection and converts to base64
   * @param {Event} e - File input change event
   */
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    
    if (file) {
      // Validate file type
      if (!file.type.startsWith('image/')) {
        alert('Please select a valid image file');
        return;
      }

      // Validate file size (max 5MB)
      if (file.size > 5 * 1024 * 1024) {
        alert('Image size should be less than 5MB');
        return;
      }

      // Convert to base64
      const reader = new FileReader();
      reader.onloadend = () => {
        dispatch({
          type: ACTIONS.SET_PROFILE_IMAGE,
          payload: reader.result,
        });
      };
      reader.readAsDataURL(file);
    }
  };

  /**
   * Triggers file input click
   */
  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  /**
   * Removes the current profile image
   */
  const handleRemoveImage = () => {
    dispatch({
      type: ACTIONS.SET_PROFILE_IMAGE,
      payload: null,
    });
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  return (
    <div className="bg-white rounded-lg shadow-sm p-6 mb-6">
      <h2 className="text-2xl font-semibold text-gray-800 mb-4">Profile Picture</h2>
      
      <div className="flex flex-col items-center">
        {/* Image preview */}
        <div className="w-32 h-32 mb-4 rounded-full overflow-hidden bg-gray-200 flex items-center justify-center">
          {profileImage ? (
            <img
              src={profileImage}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          ) : (
            <svg
              className="w-16 h-16 text-gray-400"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
            </svg>
          )}
        </div>

        {/* Hidden file input */}
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          onChange={handleFileChange}
          className="hidden"
        />

        {/* Action buttons */}
        <div className="flex gap-3">
          <button
            onClick={handleUploadClick}
            className="px-6 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 transition-colors"
          >
            {profileImage ? 'Change Photo' : 'Upload Photo'}
          </button>
          
          {profileImage && (
            <button
              onClick={handleRemoveImage}
              className="px-6 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              Remove
            </button>
          )}
        </div>

        <p className="text-xs text-gray-500 mt-3 text-center">
          Recommended: Square image, max 5MB
          <br />
          Supported formats: JPG, PNG, GIF, WebP
        </p>
      </div>
    </div>
  );
};

export default ImageUploader;

