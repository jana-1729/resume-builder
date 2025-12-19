import React from 'react';

/**
 * ClassicTemplate - A traditional, professional resume template
 * @param {Object} props - Component props
 * @param {Object} props.data - Resume data
 * @returns {JSX.Element} - Classic template component
 */
const ClassicTemplate = ({ data }) => {
  const { personalInfo, profileImage, experience, education, projects, skills, certifications, links } = data;

  return (
    <div className="bg-white w-full h-full font-serif text-gray-900">
      {/* Header */}
      <div className="border-b-4 border-gray-800 pb-6 mb-6 p-8">
        <div className="flex items-start gap-6">
          {profileImage && (
            <img
              src={profileImage}
              alt="Profile"
              className="w-28 h-28 rounded-lg border-2 border-gray-300 object-cover"
            />
          )}
          <div className="flex-1 text-center">
            <h1 className="text-5xl font-bold mb-2 text-gray-900">{personalInfo.fullName}</h1>
            <p className="text-xl text-gray-700 mb-3">{personalInfo.title}</p>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-600">
              {personalInfo.email && <span>{personalInfo.email}</span>}
              {personalInfo.phone && <span>|</span>}
              {personalInfo.phone && <span>{personalInfo.phone}</span>}
              {personalInfo.location && <span>|</span>}
              {personalInfo.location && <span>{personalInfo.location}</span>}
            </div>
          </div>
        </div>
      </div>

      <div className="px-8 pb-8">
        {/* Summary */}
        {personalInfo.summary && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-2 uppercase tracking-wide border-b border-gray-400 pb-1">
              Professional Summary
            </h2>
            <p className="text-gray-800 leading-relaxed text-justify">{personalInfo.summary}</p>
          </div>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-3 uppercase tracking-wide border-b border-gray-400 pb-1">
              Professional Experience
            </h2>
            <div className="space-y-4">
              {experience.map((exp, index) => (
                <div key={exp.id || index}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="text-lg font-bold text-gray-900">{exp.position}</h3>
                    <span className="text-sm text-gray-600 italic">
                      {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                    </span>
                  </div>
                  <p className="text-gray-700 font-semibold mb-1">
                    {exp.company}
                    {exp.location && ` • ${exp.location}`}
                  </p>
                  {exp.description && (
                    <p className="text-gray-800 text-sm mb-2 italic">{exp.description}</p>
                  )}
                  {exp.highlights && exp.highlights.length > 0 && (
                    <ul className="list-disc list-inside text-sm text-gray-800 space-y-1 ml-2">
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

        {/* Education */}
        {education.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-3 uppercase tracking-wide border-b border-gray-400 pb-1">
              Education
            </h2>
            <div className="space-y-3">
              {education.map((edu, index) => (
                <div key={edu.id || index}>
                  <div className="flex justify-between items-baseline">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">
                        {edu.degree} in {edu.field}
                      </h3>
                      <p className="text-gray-700 font-semibold">{edu.institution}</p>
                      {edu.description && (
                        <p className="text-sm text-gray-800 mt-1">{edu.description}</p>
                      )}
                    </div>
                    <div className="text-right text-sm text-gray-600">
                      <p className="italic">{edu.startDate} - {edu.endDate}</p>
                      {edu.gpa && <p className="font-semibold">GPA: {edu.gpa}</p>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Projects */}
        {projects.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-3 uppercase tracking-wide border-b border-gray-400 pb-1">
              Notable Projects
            </h2>
            <div className="space-y-3">
              {projects.map((project, index) => (
                <div key={project.id || index}>
                  <div className="flex justify-between items-baseline mb-1">
                    <h3 className="text-lg font-bold text-gray-900">{project.name}</h3>
                    <span className="text-sm text-gray-600 italic">{project.date}</span>
                  </div>
                  <p className="text-gray-700 font-semibold text-sm mb-1">{project.role}</p>
                  <p className="text-gray-800 text-sm">{project.description}</p>
                  {project.technologies && project.technologies.length > 0 && (
                    <p className="text-sm text-gray-600 mt-1">
                      <span className="font-semibold">Technologies:</span> {project.technologies.join(', ')}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-2 uppercase tracking-wide border-b border-gray-400 pb-1">
              Skills
            </h2>
            <p className="text-gray-800">{skills.join(' • ')}</p>
          </div>
        )}

        {/* Certifications */}
        {certifications.length > 0 && (
          <div className="mb-6">
            <h2 className="text-xl font-bold text-gray-900 mb-3 uppercase tracking-wide border-b border-gray-400 pb-1">
              Certifications
            </h2>
            <div className="space-y-2">
              {certifications.map((cert, index) => (
                <div key={cert.id || index}>
                  <h3 className="font-bold text-gray-900">{cert.name}</h3>
                  <p className="text-sm text-gray-700">
                    {cert.issuer} • {cert.date}
                    {cert.credentialId && ` • Credential ID: ${cert.credentialId}`}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Links */}
        {links.length > 0 && (
          <div>
            <h2 className="text-xl font-bold text-gray-900 mb-2 uppercase tracking-wide border-b border-gray-400 pb-1">
              Professional Links
            </h2>
            <div className="space-y-1">
              {links.map((link, index) => (
                <div key={link.id || index} className="text-sm">
                  <span className="font-semibold text-gray-900">{link.label}:</span>{' '}
                  <a
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-700 underline"
                  >
                    {link.url}
                  </a>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ClassicTemplate;

