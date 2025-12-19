import React from 'react';

/**
 * ModernTemplate - A modern, colorful resume template with sidebar
 * @param {Object} props - Component props
 * @param {Object} props.data - Resume data
 * @returns {JSX.Element} - Modern template component
 */
const ModernTemplate = ({ data }) => {
  const { personalInfo, profileImage, experience, education, projects, skills, certifications, links } = data;

  return (
    <div className="bg-white w-full h-full font-sans text-gray-800">
      {/* Header with profile */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 text-white p-8">
        <div className="flex items-center gap-6">
          {profileImage && (
            <img
              src={profileImage}
              alt="Profile"
              className="w-24 h-24 rounded-full border-4 border-white object-cover"
            />
          )}
          <div className="flex-1">
            <h1 className="text-4xl font-bold mb-2">{personalInfo.fullName}</h1>
            <p className="text-xl text-primary-100">{personalInfo.title}</p>
            <div className="flex flex-wrap gap-4 mt-3 text-sm">
              {personalInfo.email && (
                <span className="flex items-center gap-1">
                  <span>✉</span> {personalInfo.email}
                </span>
              )}
              {personalInfo.phone && (
                <span className="flex items-center gap-1">
                  <span>☎</span> {personalInfo.phone}
                </span>
              )}
              {personalInfo.location && (
                <span className="flex items-center gap-1">
                  <span>📍</span> {personalInfo.location}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="p-8">
        {/* Summary */}
        {personalInfo.summary && (
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-primary-700 mb-3 border-b-2 border-primary-300 pb-2">
              Professional Summary
            </h2>
            <p className="text-gray-700 leading-relaxed">{personalInfo.summary}</p>
          </div>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-primary-700 mb-3 border-b-2 border-primary-300 pb-2">
              Work Experience
            </h2>
            <div className="space-y-4">
              {experience.map((exp, index) => (
                <div key={exp.id || index}>
                  <div className="flex justify-between items-start mb-1">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">{exp.position}</h3>
                      <p className="text-primary-600 font-medium">{exp.company}</p>
                    </div>
                    <div className="text-right text-sm text-gray-600">
                      <p>{exp.startDate} - {exp.current ? 'Present' : exp.endDate}</p>
                      {exp.location && <p>{exp.location}</p>}
                    </div>
                  </div>
                  {exp.description && (
                    <p className="text-gray-700 text-sm mb-2">{exp.description}</p>
                  )}
                  {exp.highlights && exp.highlights.length > 0 && (
                    <ul className="list-disc list-inside text-sm text-gray-700 space-y-1">
                      {exp.highlights.map((highlight, i) => (
                        <li key={i}>{highlight}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-primary-700 mb-3 border-b-2 border-primary-300 pb-2">
              Projects
            </h2>
            <div className="space-y-4">
              {projects.map((project, index) => (
                <div key={project.id || index}>
                  <div className="flex justify-between items-start mb-1">
                    <h3 className="text-lg font-semibold text-gray-800">{project.name}</h3>
                    <span className="text-sm text-gray-600">{project.date}</span>
                  </div>
                  <p className="text-primary-600 text-sm font-medium mb-1">{project.role}</p>
                  <p className="text-gray-700 text-sm mb-2">{project.description}</p>
                  {project.technologies && project.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {project.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="text-xs bg-primary-100 text-primary-700 px-2 py-1 rounded"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Education */}
        {education.length > 0 && (
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-primary-700 mb-3 border-b-2 border-primary-300 pb-2">
              Education
            </h2>
            <div className="space-y-3">
              {education.map((edu, index) => (
                <div key={edu.id || index}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="text-lg font-semibold text-gray-800">
                        {edu.degree} in {edu.field}
                      </h3>
                      <p className="text-primary-600 font-medium">{edu.institution}</p>
                      {edu.description && (
                        <p className="text-sm text-gray-700 mt-1">{edu.description}</p>
                      )}
                    </div>
                    <div className="text-right text-sm text-gray-600">
                      <p>{edu.startDate} - {edu.endDate}</p>
                      {edu.gpa && <p>GPA: {edu.gpa}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-primary-700 mb-3 border-b-2 border-primary-300 pb-2">
              Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-primary-700 mb-3 border-b-2 border-primary-300 pb-2">
              Certifications
            </h2>
            <div className="space-y-2">
              {certifications.map((cert, index) => (
                <div key={cert.id || index}>
                  <h3 className="font-semibold text-gray-800">{cert.name}</h3>
                  <p className="text-sm text-gray-600">
                    {cert.issuer} • {cert.date}
                    {cert.credentialId && ` • ID: ${cert.credentialId}`}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Links */}
        {links.length > 0 && (
          <div>
            <h2 className="text-2xl font-bold text-primary-700 mb-3 border-b-2 border-primary-300 pb-2">
              Links
            </h2>
            <div className="flex flex-wrap gap-4">
              {links.map((link, index) => (
                <a
                  key={link.id || index}
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary-600 hover:underline text-sm"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ModernTemplate;

