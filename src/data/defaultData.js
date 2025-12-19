/**
 * Default resume data with sample content
 * This is loaded when the app starts for the first time
 */
export const defaultResumeData = {
  // Selected template (modern, classic, minimal)
  template: 'modern',
  
  // Profile image (base64 or URL)
  profileImage: null,
  
  // Personal information
  personalInfo: {
    fullName: 'John Doe',
    title: 'Senior Software Engineer',
    email: 'john.doe@email.com',
    phone: '+1 (555) 123-4567',
    location: 'San Francisco, CA',
    summary: 'Experienced software engineer with 8+ years of expertise in full-stack development, specializing in React, Node.js, and cloud technologies. Passionate about building scalable applications and leading high-performing teams.',
  },
  
  // Work experience entries
  experience: [
    {
      id: '1',
      company: 'Tech Corp',
      position: 'Senior Software Engineer',
      location: 'San Francisco, CA',
      startDate: '2020-01',
      endDate: 'Present',
      current: true,
      description: 'Lead development of microservices architecture serving 10M+ users. Mentored junior developers and established best practices for code quality and testing.',
      highlights: [
        'Reduced API response time by 40% through optimization',
        'Led migration to Kubernetes, improving deployment efficiency',
        'Implemented CI/CD pipeline reducing deployment time by 60%',
      ],
    },
    {
      id: '2',
      company: 'StartupXYZ',
      position: 'Full Stack Developer',
      location: 'Remote',
      startDate: '2018-06',
      endDate: '2019-12',
      current: false,
      description: 'Developed and maintained customer-facing web applications using React and Node.js. Collaborated with design team to implement responsive UI/UX.',
      highlights: [
        'Built real-time chat feature using WebSockets',
        'Improved page load time by 50% through code splitting',
        'Integrated payment gateway processing $1M+ monthly',
      ],
    },
    {
      id: '3',
      company: 'Digital Solutions Inc',
      position: 'Junior Developer',
      location: 'New York, NY',
      startDate: '2016-07',
      endDate: '2018-05',
      current: false,
      description: 'Contributed to development of enterprise web applications. Worked on both frontend and backend features.',
      highlights: [
        'Developed RESTful APIs using Node.js and Express',
        'Created responsive UI components with React',
        'Participated in agile development process',
      ],
    },
  ],
  
  // Education entries
  education: [
    {
      id: '1',
      institution: 'University of California, Berkeley',
      degree: 'Bachelor of Science',
      field: 'Computer Science',
      location: 'Berkeley, CA',
      startDate: '2012-09',
      endDate: '2016-05',
      gpa: '3.8',
      description: 'Focus on software engineering, algorithms, and data structures. Dean\'s List all semesters.',
    },
    {
      id: '2',
      institution: 'Online Learning Platform',
      degree: 'Professional Certificate',
      field: 'Cloud Architecture',
      location: 'Online',
      startDate: '2021-01',
      endDate: '2021-06',
      gpa: '',
      description: 'Advanced certification in AWS cloud services and architecture patterns.',
    },
  ],
  
  // Projects
  projects: [
    {
      id: '1',
      name: 'E-Commerce Platform',
      role: 'Lead Developer',
      date: '2023',
      description: 'Built a full-featured e-commerce platform with React, Node.js, and MongoDB. Implemented features like product search, shopping cart, payment integration, and order tracking.',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'AWS'],
      link: 'https://github.com/johndoe/ecommerce',
    },
    {
      id: '2',
      name: 'Task Management App',
      role: 'Full Stack Developer',
      date: '2022',
      description: 'Developed a collaborative task management application with real-time updates, team collaboration features, and analytics dashboard.',
      technologies: ['React', 'Firebase', 'Material-UI', 'WebSockets'],
      link: 'https://github.com/johndoe/taskmanager',
    },
    {
      id: '3',
      name: 'Weather Dashboard',
      role: 'Frontend Developer',
      date: '2021',
      description: 'Created an interactive weather dashboard with data visualization, location-based forecasts, and historical weather data analysis.',
      technologies: ['React', 'D3.js', 'OpenWeather API', 'Tailwind CSS'],
      link: 'https://github.com/johndoe/weather-dashboard',
    },
  ],
  
  // Skills (comma-separated or array)
  skills: [
    'JavaScript',
    'TypeScript',
    'React',
    'Node.js',
    'Python',
    'AWS',
    'Docker',
    'Kubernetes',
    'MongoDB',
    'PostgreSQL',
    'Git',
    'CI/CD',
    'Agile/Scrum',
    'System Design',
    'RESTful APIs',
    'GraphQL',
  ],
  
  // Certifications
  certifications: [
    {
      id: '1',
      name: 'AWS Certified Solutions Architect',
      issuer: 'Amazon Web Services',
      date: '2022-08',
      credentialId: 'AWS-12345',
    },
    {
      id: '2',
      name: 'Professional Scrum Master I',
      issuer: 'Scrum.org',
      date: '2021-03',
      credentialId: 'PSM-67890',
    },
  ],
  
  // Links (portfolio, LinkedIn, GitHub, etc.)
  links: [
    {
      id: '1',
      label: 'LinkedIn',
      url: 'https://linkedin.com/in/johndoe',
    },
    {
      id: '2',
      label: 'GitHub',
      url: 'https://github.com/johndoe',
    },
    {
      id: '3',
      label: 'Portfolio',
      url: 'https://johndoe.dev',
    },
  ],
};

