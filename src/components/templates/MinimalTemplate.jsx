import React from 'react';

/**
 * MinimalTemplate - A clean, minimalist resume template
 * @param {Object} props - Component props
 * @param {Object} props.data - Resume data
 * @returns {JSX.Element} - Minimal template component
 */
const MinimalTemplate = ({ data }) => {
  const { personalInfo, profileImage, experience, education, projects, skills, certifications, links } = data;

  return (
    <div className="bg-white w-full h-full font-sans text-gray-900">
      {/* Header */}
      <div className="p-8 pb-6">
        <div className="flex items-center gap-8 mb-6">
          {profileImage && (
            <img
              src={profileImage}
              alt="Profile"
              className="w-32 h-32 rounded-full object-cover grayscale"
            />
          )}
          <div className="flex-1">
            <h1 className="text-5xl font-light mb-2 text-gray-900 tracking-tight">
              {personalInfo.fullName}
            </h1>
            <p className="text-lg text-gray-600 font-light tracking-wide">
              {personalInfo.title}
            </p>
          </div>
        </div>

        {/* Contact info */}
        <div className="flex flex-wrap gap-6 text-sm text-gray-600 border-t border-b border-gray-300 py-3">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
          {links.map((link, index) => (
            <a
              key={link.id || index}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-900"
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>

      <div className="px-8 pb-8">
        {/* Summary */}
        {personalInfo.summary && (
          <div className="mb-8">
            <p className="text-gray-700 leading-relaxed font-light">
              {personalInfo.summary}
            </p>
          </div>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <div className="mb-8">
            <h2 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-widest">
              Experience
            </h2>
            <div className="space-y-6">
              {experience.map((exp, index) => (
                <div key={exp.id || index} className="relative pl-6 border-l-2 border-gray-300">
                  <div className="absolute -left-2 top-0 w-3 h-3 bg-gray-900 rounded-full"></div>
                  <div className="mb-1">
                    <h3 className="text-lg font-medium text-gray-900">{exp.position}</h3>
                    <div className="flex justify-between items-baseline text-sm">
                      <span className="text-gray-700 font-medium">{exp.company}</span>
                      <span className="text-gray-500 text-xs">
                        {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                      </span>
                    </div>
                  </div>
                  {exp.description && (
                    <p className="text-sm text-gray-600 mb-2 font-light">{exp.description}</p>
                  )}
                  {exp.highlights && exp.highlights.length > 0 && (
                    <ul className="space-y-1 text-sm text-gray-700 font-light">
                      {exp.highlights.map((highlight, i) => (
                        <li key={i} className="flex items-start">
                          <span className="mr-2 text-gray-400">—</span>
                          <span>{highlight}</span>
                        </li>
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
          <div className="mb-8">
            <h2 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-widest">
              Projects
            </h2>
            <div className="space-y-4">
              {projects.map((project, index) => (
                <div key={project.id || index}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="text-lg font-medium text-gray-900">{project.name}</h3>
                    <span className="text-xs text-gray-500">{project.date}</span>
                  </div>
                  <p className="text-sm text-gray-600 mb-2 font-light">{project.description}</p>
                  {project.technologies && project.technologies.length > 0 && (
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, i) => (
                        <span
                          key={i}
                          className="text-xs text-gray-600 border border-gray-300 px-2 py-1 rounded"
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
          <div className="mb-8">
            <h2 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-widest">
              Education
            </h2>
            <div className="space-y-4">
              {education.map((edu, index) => (
                <div key={edu.id || index}>
                  <div className="flex justify-between items-baseline">
                    <div>
                      <h3 className="text-lg font-medium text-gray-900">
                        {edu.degree} in {edu.field}
                      </h3>
                      <p className="text-sm text-gray-700">{edu.institution}</p>
                      {edu.description && (
                        <p className="text-sm text-gray-600 mt-1 font-light">{edu.description}</p>
                      )}
                    </div>
                    <div className="text-right text-xs text-gray-500">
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
          <div className="mb-8">
            <h2 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-widest">
              Skills
            </h2>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="text-sm text-gray-700 font-light"
                >
                  {skill}
                  {index < skills.length - 1 && <span className="ml-2 text-gray-400">•</span>}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <div className="mb-8">
            <h2 className="text-sm font-semibold text-gray-900 mb-4 uppercase tracking-widest">
              Certifications
            </h2>
            <div className="space-y-2">
              {certifications.map((cert, index) => (
                <div key={cert.id || index}>
                  <h3 className="font-medium text-gray-900">{cert.name}</h3>
                  <p className="text-sm text-gray-600 font-light">
                    {cert.issuer} • {cert.date}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MinimalTemplate;

