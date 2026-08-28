export const data = {
  name: 'Kisito',
  fullName: 'Noe Zotoglo',
  brandName: 'Noe Zotoglo',
  profilePhoto: '/profile.jpg',
  tagline: 'Developer · Cybersecurity · Mathematics & Computer Science',
  headline: 'I build software, explore systems, and study how technology can be made more secure.',
  subheadline: 'My interests sit at the intersection of software development, cybersecurity, mathematics, and problem solving.',
  email: 'noezotoglo@gmail.com',
  whatsapp: '+229 0156443287',
  whatsappLink: 'https://wa.me/2290156443287',
  github: 'https://github.com/web-tech20',
  linkedin: 'https://www.linkedin.com/in/no%C3%A9-zotoglo-14185b378',
  status: 'Open to opportunities',
  available: true,

  currentlyLearning: [
    'Cybersecurity',
    'Backend Development',
    'Systems',
    'Networking',
  ],

  about: {
    paragraphs: [
      "I'm a Mathematics and Computer Science student with a strong interest in software development, cybersecurity, and technology.",
      "I enjoy understanding how things work beneath the surface — turning ideas into functional software and solving technical problems through analysis and experimentation.",
      "My journey started with programming and progressively expanded toward backend development, Linux, networking, and cybersecurity.",
      "My goal: become a strong software engineer with deep cybersecurity knowledge and the ability to build systems that are both useful and secure.",
    ],
    stats: [
      { value: '5+', label: 'Languages' },
      { value: 'Licence 2', label: 'Maths & Informatique' },
      { value: '2024', label: 'Bac C (Mention Bien)' },
      { value: '2020', label: 'BEPC (Mention Abien)' },
    ],
  },

  skills: [
    {
      category: 'Programming',
      iconName: 'Code',
      color: '#00FF88',
      items: [
        { name: 'C', level: 75 },
        { name: 'Python', level: 80 },
        { name: 'Dart', level: 65 },
        { name: 'JavaScript', level: 78 },
      ],
    },
    {
      category: 'Web Development',
      iconName: 'Layout',
      color: '#00E5FF',
      items: [
        { name: 'HTML / CSS', level: 90 },
        { name: 'JavaScript', level: 78 },
        { name: 'Tailwind CSS', level: 82 },
        { name: 'React JS', level: 70 },
      ],
    },
    {
      category: 'Backend',
      iconName: 'Server',
      color: '#39FF88',
      items: [
        { name: 'Python / FastAPI', level: 72 },
        { name: 'REST APIs', level: 75 },
        { name: 'SQL / SQLite', level: 68 },
        { name: 'Uvicorn', level: 65 },
      ],
    },
    {
      category: 'Systems & Networking',
      iconName: 'Cpu',
      color: '#00E5FF',
      items: [
        { name: 'Linux / Kali Linux', level: 78 },
        { name: 'Networking Fundamentals', level: 65 },
        { name: 'Command Line / Shell', level: 82 },
      ],
    },
    {
      category: 'Cybersecurity',
      iconName: 'ShieldCheck',
      color: '#00FF88',
      items: [
        { name: 'Security Fundamentals', level: 75 },
        { name: 'Web & Network Security', level: 72 },
        { name: 'OWASP Concepts', level: 68 },
        { name: 'CTF / Security Challenges', level: 65 },
        { name: 'Security Analysis', level: 65 },
      ],
    },
    {
      category: 'Tools',
      iconName: 'Wrench',
      color: '#39FF88',
      items: [
        { name: 'Git / GitHub', level: 82 },
        { name: 'Postman', level: 75 },
        { name: 'Vim / Nano', level: 70 },
        { name: 'draw.io', level: 65 },
      ],
    },
  ],

  projects: [
    {
      title: 'Portfolio Personnel',
      description: 'Mon portfolio personnel — conçu et développé from scratch avec un design cyber green premium. Responsive, animations fluides, composants React.',
      tags: ['React', 'Vite', 'Tailwind CSS', 'Lucide Icons'],
      link: '#',
      github: 'https://github.com/web-tech20',
      type: 'Frontend',
      color: '#00FF88',
    },
    {
      title: 'API REST FastAPI',
      description: 'API RESTful construite avec FastAPI et SQLite. Endpoints documentés, gestion des erreurs, et tests avec Postman.',
      tags: ['Python', 'FastAPI', 'SQLite', 'REST API'],
      link: null,
      github: 'https://github.com/web-tech20',
      type: 'Backend',
      color: '#00E5FF',
    },
    {
      title: 'Expérimentations Cybersec',
      description: 'Challenges CTF, analyses de sécurité web, et expérimentations pratiques sur Kali Linux. OWASP, réseaux, et sécurité système.',
      tags: ['CTF', 'Kali Linux', 'OWASP', 'Web Security'],
      link: null,
      github: 'https://github.com/web-tech20',
      type: 'Security',
      color: '#39FF88',
    },
    {
      title: 'Projets Algorithmiques C',
      description: 'Implémentations d\'algorithmes fondamentaux en C. Structures de données, algorithmes de tri, et résolution de problèmes mathématiques.',
      tags: ['C', 'Algorithms', 'Data Structures', 'Math'],
      link: null,
      github: 'https://github.com/web-tech20',
      type: 'Systems',
      color: '#00E5FF',
    },
  ],

  education: [
    {
      degree: 'Licence — Mathématiques & Informatique',
      school: 'FAST — Université d\'Abomey-Calavi',
      period: '2024 – Présent',
      description: 'Un parcours académique pluridisciplinaire combinant mathématiques, informatique, algorithmes, programmation et résolution de problèmes.',
      focus: ['Mathematics', 'Computer Science', 'Algorithms', 'Programming', 'Problem Solving', 'Computer Systems'],
    },
    {
      degree: 'Baccalauréat Série C — Mention Bien',
      school: 'Session 2024',
      period: '2024',
      description: 'Baccalauréat scientifique série C obtenu avec mention Bien.',
      focus: ['Mathématiques', 'Physique', 'Sciences'],
    },
    {
      degree: 'BEPC — Mention Abien',
      school: 'Session 2020',
      period: '2020',
      description: 'Brevet d\'études du premier cycle.',
      focus: ['Enseignement Général'],
    },
  ],

  activities: [
    {
      title: 'Hackathons & Technical Challenges',
      description: 'Participation à des défis techniques axés sur la technologie, la programmation, la cybersécurité et la résolution de problèmes.',
      iconName: 'Trophy',
      areas: ['Programming', 'Cybersecurity', 'Technology'],
    },
    {
      title: 'Continuous Learning',
      description: 'Exploration régulière de nouvelles technologies, concepts de sécurité, langages et frameworks à travers des projets pratiques.',
      iconName: 'BookOpen',
      areas: ['Security Concepts', 'Frameworks', 'Systems'],
    },
    {
      title: 'Code & Open Source',
      description: 'La majorité de mon travail vit dans du code. Explorez mes dépôts, expérimentations et projets sur GitHub.',
      iconName: 'GitBranch',
      areas: ['Software Projects', 'APIs', 'Experiments'],
    },
  ],
}
