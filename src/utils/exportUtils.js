import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';
import { Document, Packer, Paragraph, TextRun, HeadingLevel, AlignmentType, BorderStyle } from 'docx';
import { saveAs } from 'file-saver';

/**
 * Exports the resume as a PDF file
 * Captures the resume preview element and converts it to PDF
 * @param {string} filename - Name of the PDF file (without extension)
 * @returns {Promise<void>}
 */
export const exportToPDF = async (filename = 'resume') => {
  try {
    const element = document.getElementById('resume-preview');
    
    if (!element) {
      throw new Error('Resume preview element not found');
    }

    // Show loading state
    const originalContent = element.innerHTML;
    
    // Capture the element as canvas
    const canvas = await html2canvas(element, {
      scale: 2,
      useCORS: true,
      logging: false,
      backgroundColor: '#ffffff',
    });

    // Calculate PDF dimensions
    const imgWidth = 210; // A4 width in mm
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    
    // Create PDF
    const pdf = new jsPDF({
      orientation: imgHeight > imgWidth ? 'portrait' : 'portrait',
      unit: 'mm',
      format: 'a4',
    });

    const imgData = canvas.toDataURL('image/png');
    pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);

    // Save the PDF
    pdf.save(`${filename}.pdf`);
    
    return true;
  } catch (error) {
    console.error('Error exporting to PDF:', error);
    alert('Failed to export PDF. Please try again.');
    return false;
  }
};

/**
 * Exports the resume as a DOC file
 * Converts resume data to a structured Word document
 * @param {Object} data - Resume data
 * @param {string} filename - Name of the DOC file (without extension)
 * @returns {Promise<void>}
 */
export const exportToDOC = async (data, filename = 'resume') => {
  try {
    const { personalInfo, experience, education, projects, skills, certifications, links } = data;

    const sections = [];

    // Header section
    sections.push(
      new Paragraph({
        text: personalInfo.fullName,
        heading: HeadingLevel.HEADING_1,
        alignment: AlignmentType.CENTER,
        spacing: { after: 200 },
      }),
      new Paragraph({
        text: personalInfo.title,
        alignment: AlignmentType.CENTER,
        spacing: { after: 100 },
      }),
      new Paragraph({
        children: [
          new TextRun({
            text: [
              personalInfo.email,
              personalInfo.phone,
              personalInfo.location,
            ]
              .filter(Boolean)
              .join(' | '),
          }),
        ],
        alignment: AlignmentType.CENTER,
        spacing: { after: 300 },
      })
    );

    // Professional Summary
    if (personalInfo.summary) {
      sections.push(
        new Paragraph({
          text: 'PROFESSIONAL SUMMARY',
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 200, after: 100 },
        }),
        new Paragraph({
          text: personalInfo.summary,
          spacing: { after: 300 },
        })
      );
    }

    // Work Experience
    if (experience.length > 0) {
      sections.push(
        new Paragraph({
          text: 'WORK EXPERIENCE',
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 200, after: 100 },
        })
      );

      experience.forEach((exp) => {
        sections.push(
          new Paragraph({
            children: [
              new TextRun({
                text: exp.position,
                bold: true,
                size: 24,
              }),
            ],
            spacing: { before: 100, after: 50 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `${exp.company} | ${exp.startDate} - ${exp.current ? 'Present' : exp.endDate}`,
                italics: true,
              }),
            ],
            spacing: { after: 100 },
          })
        );

        if (exp.description) {
          sections.push(
            new Paragraph({
              text: exp.description,
              spacing: { after: 100 },
            })
          );
        }

        if (exp.highlights && exp.highlights.length > 0) {
          exp.highlights.forEach((highlight) => {
            sections.push(
              new Paragraph({
                text: `• ${highlight}`,
                spacing: { after: 50 },
              })
            );
          });
        }

        sections.push(
          new Paragraph({
            text: '',
            spacing: { after: 200 },
          })
        );
      });
    }

    // Projects
    if (projects.length > 0) {
      sections.push(
        new Paragraph({
          text: 'PROJECTS',
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 200, after: 100 },
        })
      );

      projects.forEach((project) => {
        sections.push(
          new Paragraph({
            children: [
              new TextRun({
                text: `${project.name} | ${project.role}`,
                bold: true,
                size: 24,
              }),
            ],
            spacing: { before: 100, after: 50 },
          }),
          new Paragraph({
            text: project.description,
            spacing: { after: 100 },
          })
        );

        if (project.technologies && project.technologies.length > 0) {
          sections.push(
            new Paragraph({
              text: `Technologies: ${project.technologies.join(', ')}`,
              spacing: { after: 200 },
            })
          );
        }
      });
    }

    // Education
    if (education.length > 0) {
      sections.push(
        new Paragraph({
          text: 'EDUCATION',
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 200, after: 100 },
        })
      );

      education.forEach((edu) => {
        sections.push(
          new Paragraph({
            children: [
              new TextRun({
                text: `${edu.degree} in ${edu.field}`,
                bold: true,
                size: 24,
              }),
            ],
            spacing: { before: 100, after: 50 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `${edu.institution} | ${edu.startDate} - ${edu.endDate}`,
                italics: true,
              }),
            ],
            spacing: { after: edu.gpa ? 50 : 200 },
          })
        );

        if (edu.gpa) {
          sections.push(
            new Paragraph({
              text: `GPA: ${edu.gpa}`,
              spacing: { after: 200 },
            })
          );
        }
      });
    }

    // Skills
    if (skills.length > 0) {
      sections.push(
        new Paragraph({
          text: 'SKILLS',
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 200, after: 100 },
        }),
        new Paragraph({
          text: skills.join(' • '),
          spacing: { after: 300 },
        })
      );
    }

    // Certifications
    if (certifications.length > 0) {
      sections.push(
        new Paragraph({
          text: 'CERTIFICATIONS',
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 200, after: 100 },
        })
      );

      certifications.forEach((cert) => {
        sections.push(
          new Paragraph({
            children: [
              new TextRun({
                text: cert.name,
                bold: true,
              }),
              new TextRun({
                text: ` | ${cert.issuer} | ${cert.date}`,
              }),
            ],
            spacing: { after: 100 },
          })
        );
      });
    }

    // Links
    if (links.length > 0) {
      sections.push(
        new Paragraph({
          text: 'LINKS',
          heading: HeadingLevel.HEADING_2,
          spacing: { before: 200, after: 100 },
        })
      );

      links.forEach((link) => {
        sections.push(
          new Paragraph({
            text: `${link.label}: ${link.url}`,
            spacing: { after: 50 },
          })
        );
      });
    }

    // Create document
    const doc = new Document({
      sections: [
        {
          properties: {},
          children: sections,
        },
      ],
    });

    // Generate and save
    const blob = await Packer.toBlob(doc);
    saveAs(blob, `${filename}.docx`);
    
    return true;
  } catch (error) {
    console.error('Error exporting to DOC:', error);
    alert('Failed to export DOC. Please try again.');
    return false;
  }
};

/**
 * Triggers the print dialog for the resume
 */
export const printResume = () => {
  window.print();
};

