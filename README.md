# Resume Builder

A modern, frontend-only Resume Builder web application built with React, Vite, and Tailwind CSS. Create professional resumes with multiple templates, live preview, and export to PDF/DOC formats.

## ✨ Features

### Core Functionality
- **Dynamic Resume Building**: Add, edit, and delete resume sections in real-time
- **Multiple Sections Support**:
  - Personal Information (name, title, contact details, summary)
  - Work Experience (with highlights and achievements)
  - Education History
  - Projects (with technologies used)
  - Skills
  - Certifications
  - Professional Links (LinkedIn, GitHub, Portfolio, etc.)

### Templates
- **3 Professional Templates**:
  - 🎨 **Modern**: Colorful and contemporary design with gradient header
  - 📄 **Classic**: Traditional and professional serif layout
  - ✨ **Minimal**: Clean and simple design with timeline

### Profile Picture
- Upload profile pictures (JPG, PNG, GIF, WebP)
- Live preview in resume
- Frontend-only image handling (base64 conversion)
- Image validation (size and type)

### Export Options
- **PDF Export**: High-quality PDF generation using html2canvas and jsPDF
- **DOC Export**: Editable Word document (.docx) using docx library
- **Print**: Print-friendly layout with optimized styles

### User Experience
- **Live Preview**: Instant updates as you type
- **Auto-Save**: Data persists in localStorage
- **Responsive Design**: Works on desktop and tablet
- **Smooth Animations**: Polished transitions and interactions
- **Tab Navigation**: Easy switching between sections
- **Template Switching**: Change templates without losing data

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher recommended)
- npm or yarn

### Installation

1. **Clone or navigate to the project directory**:
```bash
cd /Users/janarthanans/Projects/resume-builder
```

2. **Install dependencies**:
```bash
npm install
```

3. **Start the development server**:
```bash
npm run dev
```

4. **Open your browser** and navigate to:
```
http://localhost:5173
```

### Building for Production

To create a production build:
```bash
npm run build
```

To preview the production build:
```bash
npm run preview
```

## 📁 Project Structure

```
resume-builder/
├── src/
│   ├── components/
│   │   ├── forms/
│   │   │   ├── PersonalInfoForm.jsx      # Personal information form
│   │   │   ├── ExperienceForm.jsx        # Work experience form
│   │   │   ├── EducationForm.jsx         # Education form
│   │   │   ├── ProjectForm.jsx           # Projects form
│   │   │   ├── SkillsForm.jsx            # Skills form
│   │   │   └── AdditionalSectionsForm.jsx # Certifications & links
│   │   ├── templates/
│   │   │   ├── ModernTemplate.jsx        # Modern template design
│   │   │   ├── ClassicTemplate.jsx       # Classic template design
│   │   │   └── MinimalTemplate.jsx       # Minimal template design
│   │   ├── ImageUploader.jsx             # Profile picture uploader
│   │   ├── TemplateSwitcher.jsx          # Template selection component
│   │   ├── ResumePreview.jsx             # Resume preview container
│   │   └── ExportButtons.jsx             # Export functionality
│   ├── context/
│   │   └── ResumeContext.jsx             # Global state management
│   ├── data/
│   │   └── defaultData.js                # Default/sample resume data
│   ├── utils/
│   │   └── exportUtils.js                # PDF/DOC export utilities
│   ├── App.jsx                           # Main application component
│   ├── main.jsx                          # Application entry point
│   └── index.css                         # Global styles with Tailwind
├── index.html                            # HTML template
├── package.json                          # Dependencies and scripts
├── vite.config.js                        # Vite configuration
├── tailwind.config.js                    # Tailwind CSS configuration
├── postcss.config.js                     # PostCSS configuration
└── README.md                             # This file
```

## 🎯 How to Use

1. **Choose a Template**: Select from Modern, Classic, or Minimal designs
2. **Upload Profile Picture** (Optional): Add a professional photo
3. **Fill Personal Information**: Add your name, title, contact details, and summary
4. **Add Work Experience**: Include your job history with achievements
5. **Add Education**: List your educational background
6. **Add Projects**: Showcase your notable projects
7. **Add Skills**: List your technical and soft skills
8. **Add Additional Sections**: Include certifications and professional links
9. **Preview in Real-Time**: See changes instantly on the right panel
10. **Export**: Download as PDF or DOC, or print directly

## 🛠️ Technologies Used

- **React 18**: UI library with functional components and hooks
- **Vite**: Fast build tool and development server
- **Tailwind CSS**: Utility-first CSS framework
- **html2canvas**: HTML to canvas conversion for PDF export
- **jsPDF**: PDF generation library
- **docx**: Word document generation library
- **file-saver**: Client-side file saving

## 💾 Data Persistence

All resume data is automatically saved to your browser's localStorage. Your data persists across sessions and page refreshes. No backend or authentication required.

## 🎨 Customization

### Adding New Templates

1. Create a new template component in `src/components/templates/`
2. Import and add it to `ResumePreview.jsx`
3. Update the template list in `TemplateSwitcher.jsx`

### Modifying Styles

- Global styles: Edit `src/index.css`
- Tailwind configuration: Edit `tailwind.config.js`
- Component-specific styles: Use Tailwind utility classes

## 📝 Code Quality

- **Well-Commented**: Every function includes JSDoc comments explaining:
  - What the function does
  - Parameters it receives
  - What it returns or updates
- **Reusable Components**: Modular design for easy maintenance
- **Clean Code**: Follows React best practices
- **Type Safety**: PropTypes documentation in comments

## 🌐 Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## 🐛 Known Limitations

- PDF export quality depends on browser rendering
- Large profile images may increase file size
- Print layout optimized for A4 paper size
- No backend - data is stored locally only

## 🤝 Contributing

This is a standalone project. Feel free to fork and customize for your needs.

## 📄 License

This project is open source and available for personal and commercial use.

## 🙏 Acknowledgments

- Built with modern web technologies
- Inspired by professional resume builders
- Designed for simplicity and ease of use

---

**Happy Resume Building! 🎉**

For questions or issues, please refer to the inline code comments or documentation.

