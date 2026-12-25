export const portfolioData = {
  person: {
    name: 'Devanshu Sachdeva',
    firstName: 'Devanshu',
    role: 'Full Stack Developer (MERN)',
    location: 'Jaipur, India',
    timezone: 'Asia/Kolkata',
    email: 'devanshusachdeva2003@gmail.com',
    photoSrc: '/images/devanshu-cutout.png',
    summary:
      'Full Stack Developer with a completed Master of Computer Applications (MCA) and hands-on experience building web applications with the MERN stack, Next.js, and TypeScript. Comfortable across RESTful APIs, JWT role-based access control, real-time systems, and Progressive Web Apps.',
    achievement:
      'Shared web development projects and technical content on LinkedIn, achieving 1M+ impressions.',
    certification: {
      title: 'Introduction to Generative AI',
      issuer: 'Simplilearn SkillUp (powered by Google Cloud)',
      date: 'Oct 2026',
      code: '10974645',
    },
  },

  nav: {
    links: [
      { label: 'Work', href: '#doors' },
      { label: 'Skills', href: '#skills' },
      { label: 'Journey', href: '#journey' },
      { label: 'Contact', href: '#contact' },
    ],
  },

  hero: {
    eyebrow: 'Jaipur · Full Stack Engineer',
    greeting: "Hi, I'm Devanshu.",
    leadIn: 'I am a',
    flipRoles: [
      {
        title: 'MERN Developer',
        note: 'MongoDB · Express.js · React.js · Node.js',
        tag: '01 / STACK',
      },
      {
        title: 'Next.js Developer',
        note: 'TypeScript · Tailwind CSS · App Router · PWAs',
        tag: '02 / FRONTEND',
      },
      {
        title: 'Real-Time App Builder',
        note: 'LiveKit · Socket.IO · WebRTC · Presence',
        tag: '03 / LIVE SYSTEMS',
      },
    ],
    ctaPrimary: 'Start a conversation',
    ctaSecondary: 'See my work',
    stats: [
      { label: 'Current Role', value: 'Full Stack Dev @ Emizen Tech' },
      { label: 'LinkedIn Reach', value: '1M+ Impressions' },
      { label: 'Education', value: 'MCA · JECRC University' },
    ],
  },

  projects: [
    {
      id: 'meetx',
      slug: 'meetx',
      name: 'MeetX',
      plateNumber: '01',
      doorStyle: 'studio-glass',
      liveUrl: 'https://meetx-ds.vercel.app/',
      displayHost: 'meetx-ds.vercel.app',
      subtitle: 'Video Conferencing & Collaboration Platform',
      tagline:
        'A full-stack MERN Progressive Web App engineered for low-latency video rooms, live chat, and team presence.',
      accent: '#0F766E',
      glowColor: '#5EEAD4',
      screenshotSrc: '/images/projects/meetx.png',
      videoSrc: '/videos/project-demo.mp4',
      tech: [
        'MongoDB',
        'Express.js',
        'React.js',
        'Node.js',
        'LiveKit',
        'Socket.IO',
        'Tailwind CSS',
        'PWA',
      ],
      features: [
        {
          title: 'Real-Time Video & Collaboration',
          detail:
            'Built a full-stack MERN PWA for real-time video conferencing and team collaboration powered by LiveKit.',
          imageSrc: '/images/projects/meetx-1.png',
          tags: ['LiveKit', 'WebRTC', 'React.js'],
        },
        {
          title: 'Live Chat & Presence Indicators',
          detail:
            'Implemented instant room chat, live participant presence indicators, and synchronized room management with Socket.IO and LiveKit.',
          imageSrc: '/images/projects/meetx-2.png',
          tags: ['Socket.IO', 'Node.js', 'Express.js'],
        },
        {
          title: 'Installable Offline-Ready PWA',
          detail:
            'Delivered an installable Progressive Web App with offline support, push notifications, and a responsive cross-device interface.',
          imageSrc: '/images/projects/meetx-3.png',
          tags: ['PWA', 'Tailwind CSS', 'Responsive'],
        },
        {
          title: 'JWT & Role-Based Security',
          detail:
            'Secured rooms and user sessions using JWT authentication, role-based access control, and structured session management.',
          imageSrc: '/images/projects/meetx-4.png',
          tags: ['JWT', 'RBAC', 'MongoDB'],
        },
      ],
    },
    {
      id: 'blog-platform',
      slug: 'blog-platform',
      name: 'Blog Platform',
      plateNumber: '02',
      doorStyle: 'editorial-panel',
      liveUrl: 'https://www.devanshusachdeva.me/',
      displayHost: 'www.devanshusachdeva.me',
      subtitle: 'MERN Stack Publishing & Social Platform',
      tagline:
        'A multi-role publishing studio with personalized feeds, social following, and structured editorial permissions.',
      accent: '#9D3C62',
      glowColor: '#FDBA74',
      screenshotSrc: '/images/projects/blog.png',
      videoSrc: '/videos/project-demo.mp4',
      tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
      features: [
        {
          title: 'Multi-Role Access Control',
          detail:
            'Developed a full-stack blog application with role-based access control (Admin, Author, User) and JWT authentication.',
          imageSrc: '/images/projects/blog-1.png',
          tags: ['JWT', 'Admin / Author / User', 'Express.js'],
        },
        {
          title: 'Editorial Workflow & Feeds',
          detail:
            'Implemented creating, editing, deleting, and publishing of posts alongside personalized content feeds.',
          imageSrc: '/images/projects/blog-2.png',
          tags: ['MongoDB', 'RESTful APIs', 'Node.js'],
        },
        {
          title: 'Follow & Unfollow Social Graph',
          detail:
            'Built a follow/unfollow social system paired with a clean, responsive React.js interface.',
          imageSrc: '/images/projects/blog-3.png',
          tags: ['React.js', 'Social Graph', 'UI'],
        },
        {
          title: 'College Showcase Recognition',
          detail:
            'Presented the platform at college and received positive feedback on its design and functionality.',
          imageSrc: '/images/projects/blog-4.png',
          tags: ['MERN', 'Architecture', 'Design'],
        },
      ],
    },
    {
      id: 'file-sharing-app',
      slug: 'file-sharing-app',
      name: 'File Sharing App',
      plateNumber: '03',
      doorStyle: 'vault-ribbed',
      liveUrl: 'https://file.devanshusachdeva.me/',
      displayHost: 'file.devanshusachdeva.me',
      subtitle: 'Secure File Sharing Web Application',
      tagline:
        'An installable Next.js PWA for unique link sharing, expiring access, and granular file visibility.',
      accent: '#3F51A3',
      glowColor: '#93C5FD',
      screenshotSrc: '/images/projects/fileshare.png',
      videoSrc: '/videos/project-demo.mp4',
      tech: ['MongoDB', 'Express.js', 'Next.js', 'Node.js', 'PWA'],
      features: [
        {
          title: 'Installable Sharing PWA',
          detail:
            'Built a secure file-sharing Progressive Web App with installable app support, offline access, and a responsive cross-device experience.',
          imageSrc: '/images/projects/fileshare-1.png',
          tags: ['Next.js', 'PWA', 'Responsive'],
        },
        {
          title: 'Expiring & Unique Links',
          detail:
            'Implemented unique link generation, expiring share links, and role-based permissions for controlled distribution.',
          imageSrc: '/images/projects/fileshare-2.png',
          tags: ['Expiring Links', 'RBAC', 'Node.js'],
        },
        {
          title: 'Multer Uploads & MongoDB Metadata',
          detail:
            'Handled file uploads with Multer middleware and stored structured metadata in MongoDB with efficient retrieval logic.',
          imageSrc: '/images/projects/fileshare-3.png',
          tags: ['Multer', 'MongoDB', 'Express.js'],
        },
        {
          title: 'Private, Public & Shared Visibility',
          detail:
            'Developed authentication and authorization to cleanly manage Private, Public, and Shared file visibility states.',
          imageSrc: '/images/projects/fileshare-4.png',
          tags: ['Auth', 'Authorization', 'Visibility'],
        },
      ],
    },
  ],

  journey: [
    {
      year: '2026',
      period: 'May 2026 – Present',
      title: 'Full Stack Developer (Full-Time)',
      org: 'Emizen Tech Private Ltd., Jaipur',
      type: 'Work',
      highlights: [
        'Develop full-stack web applications using the MERN stack (MongoDB, Express.js, React.js, Node.js).',
        'Build responsive user interfaces with React.js, Next.js, TypeScript, Tailwind CSS, HTML, CSS, and JavaScript.',
        'Design and implement server-side logic, RESTful APIs, and efficient MongoDB data retrieval.',
      ],
    },
    {
      year: '2026',
      period: 'Jan 2026 – May 2026',
      title: 'Full Stack Developer Intern',
      org: 'Emizen Tech Private Ltd., Jaipur',
      type: 'Internship',
      highlights: [
        'Contributed to front-end and back-end development of MERN stack applications using React.js, Next.js, TypeScript, and Tailwind CSS.',
        'Developed RESTful APIs with Node.js and Express.js and managed application data in MongoDB.',
      ],
    },
    {
      year: '2024',
      period: '2024 – Completed',
      title: 'Master of Computer Applications (MCA)',
      org: 'JECRC University, Jaipur',
      type: 'Education',
      highlights: [
        'Specialization in Full Stack Development.',
        'CGPA: Semester I – 7.05 | Semester II – 8.0 | Semester III – 8.8.',
      ],
    },
    {
      year: '2021',
      period: '2021 – 2024',
      title: 'Bachelor of Computer Applications (BCA)',
      org: 'Engineering College Bikaner',
      type: 'Education',
      highlights: ['Graduated with CGPA: 7.5.'],
    },
  ],

  skills: {
    Frontend: ['React.js', 'Next.js', 'TypeScript', 'JavaScript', 'HTML', 'CSS', 'Tailwind CSS', 'React Router'],
    Backend: ['Node.js', 'Express.js', 'RESTful APIs', 'JWT Authentication', 'Multer'],
    Databases: ['MongoDB', 'PostgreSQL'],
    'Real-Time & Web': ['Socket.IO', 'WebRTC', 'LiveKit', 'Progressive Web Apps (PWA)'],
    'Tools & Concepts': ['Git', 'GitHub', 'Figma', 'Object-Oriented Programming (OOP)'],
  },

  contact: {
    heading: "Got an idea? Let's build it.",
    subcopy:
      'Open to full-stack product engineering, real-time web systems, and collaborative engineering teams.',
    email: 'devanshusachdeva2003@gmail.com',
    socials: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/in/devanshu-sachdeva/', note: '1M+ impressions' },
      { label: 'GitHub', href: 'https://github.com/devanshusachdeva2003', note: 'MERN & Next.js' },
      { label: 'Email', href: 'mailto:devanshusachdeva2003@gmail.com', note: 'Direct' },
    ],
  },
};
