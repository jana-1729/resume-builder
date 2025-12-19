import React, { createContext, useContext, useReducer, useEffect } from 'react';
import { defaultResumeData } from '../data/defaultData';

// Create context for resume data
const ResumeContext = createContext();

// Action types for reducer
const ACTIONS = {
  SET_PERSONAL_INFO: 'SET_PERSONAL_INFO',
  SET_PROFILE_IMAGE: 'SET_PROFILE_IMAGE',
  ADD_EXPERIENCE: 'ADD_EXPERIENCE',
  UPDATE_EXPERIENCE: 'UPDATE_EXPERIENCE',
  DELETE_EXPERIENCE: 'DELETE_EXPERIENCE',
  ADD_EDUCATION: 'ADD_EDUCATION',
  UPDATE_EDUCATION: 'UPDATE_EDUCATION',
  DELETE_EDUCATION: 'DELETE_EDUCATION',
  ADD_PROJECT: 'ADD_PROJECT',
  UPDATE_PROJECT: 'UPDATE_PROJECT',
  DELETE_PROJECT: 'DELETE_PROJECT',
  SET_SKILLS: 'SET_SKILLS',
  ADD_CERTIFICATION: 'ADD_CERTIFICATION',
  UPDATE_CERTIFICATION: 'UPDATE_CERTIFICATION',
  DELETE_CERTIFICATION: 'DELETE_CERTIFICATION',
  ADD_LINK: 'ADD_LINK',
  UPDATE_LINK: 'UPDATE_LINK',
  DELETE_LINK: 'DELETE_LINK',
  SET_TEMPLATE: 'SET_TEMPLATE',
  LOAD_DATA: 'LOAD_DATA',
  RESET_DATA: 'RESET_DATA',
};

/**
 * Reducer function to manage resume state
 * @param {Object} state - Current state
 * @param {Object} action - Action with type and payload
 * @returns {Object} - New state
 */
const resumeReducer = (state, action) => {
  switch (action.type) {
    case ACTIONS.SET_PERSONAL_INFO:
      return { ...state, personalInfo: { ...state.personalInfo, ...action.payload } };
    
    case ACTIONS.SET_PROFILE_IMAGE:
      return { ...state, profileImage: action.payload };
    
    case ACTIONS.ADD_EXPERIENCE:
      return { ...state, experience: [...state.experience, action.payload] };
    
    case ACTIONS.UPDATE_EXPERIENCE:
      return {
        ...state,
        experience: state.experience.map((exp, idx) =>
          idx === action.payload.index ? action.payload.data : exp
        ),
      };
    
    case ACTIONS.DELETE_EXPERIENCE:
      return {
        ...state,
        experience: state.experience.filter((_, idx) => idx !== action.payload),
      };
    
    case ACTIONS.ADD_EDUCATION:
      return { ...state, education: [...state.education, action.payload] };
    
    case ACTIONS.UPDATE_EDUCATION:
      return {
        ...state,
        education: state.education.map((edu, idx) =>
          idx === action.payload.index ? action.payload.data : edu
        ),
      };
    
    case ACTIONS.DELETE_EDUCATION:
      return {
        ...state,
        education: state.education.filter((_, idx) => idx !== action.payload),
      };
    
    case ACTIONS.ADD_PROJECT:
      return { ...state, projects: [...state.projects, action.payload] };
    
    case ACTIONS.UPDATE_PROJECT:
      return {
        ...state,
        projects: state.projects.map((proj, idx) =>
          idx === action.payload.index ? action.payload.data : proj
        ),
      };
    
    case ACTIONS.DELETE_PROJECT:
      return {
        ...state,
        projects: state.projects.filter((_, idx) => idx !== action.payload),
      };
    
    case ACTIONS.SET_SKILLS:
      return { ...state, skills: action.payload };
    
    case ACTIONS.ADD_CERTIFICATION:
      return { ...state, certifications: [...state.certifications, action.payload] };
    
    case ACTIONS.UPDATE_CERTIFICATION:
      return {
        ...state,
        certifications: state.certifications.map((cert, idx) =>
          idx === action.payload.index ? action.payload.data : cert
        ),
      };
    
    case ACTIONS.DELETE_CERTIFICATION:
      return {
        ...state,
        certifications: state.certifications.filter((_, idx) => idx !== action.payload),
      };
    
    case ACTIONS.ADD_LINK:
      return { ...state, links: [...state.links, action.payload] };
    
    case ACTIONS.UPDATE_LINK:
      return {
        ...state,
        links: state.links.map((link, idx) =>
          idx === action.payload.index ? action.payload.data : link
        ),
      };
    
    case ACTIONS.DELETE_LINK:
      return {
        ...state,
        links: state.links.filter((_, idx) => idx !== action.payload),
      };
    
    case ACTIONS.SET_TEMPLATE:
      return { ...state, template: action.payload };
    
    case ACTIONS.LOAD_DATA:
      return { ...action.payload };
    
    case ACTIONS.RESET_DATA:
      return { ...defaultResumeData };
    
    default:
      return state;
  }
};

/**
 * ResumeProvider component that wraps the app and provides resume context
 * @param {Object} props - Component props
 * @param {React.ReactNode} props.children - Child components
 * @returns {JSX.Element} - Provider component
 */
export const ResumeProvider = ({ children }) => {
  // Initialize state with data from localStorage or default data
  const [state, dispatch] = useReducer(resumeReducer, defaultResumeData, (initial) => {
    try {
      const savedData = localStorage.getItem('resumeData');
      return savedData ? JSON.parse(savedData) : initial;
    } catch (error) {
      console.error('Error loading saved data:', error);
      return initial;
    }
  });

  // Save to localStorage whenever state changes
  useEffect(() => {
    try {
      localStorage.setItem('resumeData', JSON.stringify(state));
    } catch (error) {
      console.error('Error saving data:', error);
    }
  }, [state]);

  return (
    <ResumeContext.Provider value={{ state, dispatch, ACTIONS }}>
      {children}
    </ResumeContext.Provider>
  );
};

/**
 * Custom hook to use the resume context
 * @returns {Object} - Context value with state, dispatch, and ACTIONS
 */
export const useResume = () => {
  const context = useContext(ResumeContext);
  if (!context) {
    throw new Error('useResume must be used within a ResumeProvider');
  }
  return context;
};

