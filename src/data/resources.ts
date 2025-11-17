import { Resource, ResourceType } from '../types/resource';

export const resources: Resource[] = [
  // Physics Resources
  {
    id: 'res-001',
    title: 'Introduction to Quantum Mechanics',
    type: ResourceType.VIDEO,
    description: 'A comprehensive introduction to the principles of quantum mechanics and wave-particle duality',
    url: 'https://www.youtube.com/watch?v=example1',
    embedUrl: 'https://www.youtube.com/embed/example1',
    subCategoryId: 'physics',
    duration: '45:30',
    featured: true
  },
  {
    id: 'res-002',
    title: 'Understanding Gravity and Relativity',
    type: ResourceType.PDF,
    description: 'Einstein\'s theory of general relativity explained with clear diagrams and examples',
    url: 'https://example.com/gravity-relativity.pdf',
    subCategoryId: 'physics',
    featured: false
  },
  {
    id: 'res-003',
    title: 'The Standard Model of Particle Physics',
    type: ResourceType.ARTICLE,
    description: 'An accessible guide to the fundamental particles and forces that make up our universe',
    url: 'https://example.com/articles/standard-model',
    subCategoryId: 'physics',
    featured: false
  },
  {
    id: 'res-004',
    title: 'Thermodynamics Fundamentals',
    type: ResourceType.VIDEO,
    description: 'Learn about heat, energy transfer, and the laws of thermodynamics',
    url: 'https://www.youtube.com/watch?v=example2',
    embedUrl: 'https://www.youtube.com/embed/example2',
    subCategoryId: 'physics',
    duration: '38:15',
    featured: false
  },
  {
    id: 'res-005',
    title: 'Electromagnetism Explained',
    type: ResourceType.PODCAST,
    description: 'A deep dive into electric and magnetic fields and their interactions',
    url: 'https://example.com/podcasts/electromagnetism.mp3',
    embedUrl: 'https://example.com/podcasts/electromagnetism.mp3',
    subCategoryId: 'physics',
    duration: '52:00',
    featured: false
  },

  // Biology Resources
  {
    id: 'res-006',
    title: 'Cell Biology: The Building Blocks of Life',
    type: ResourceType.VIDEO,
    description: 'Explore the structure and function of cells, from organelles to cellular processes',
    url: 'https://www.youtube.com/watch?v=example3',
    embedUrl: 'https://www.youtube.com/embed/example3',
    subCategoryId: 'biology',
    duration: '42:20',
    featured: true
  },
  {
    id: 'res-007',
    title: 'DNA and Genetics Guide',
    type: ResourceType.PDF,
    description: 'Complete guide to DNA structure, replication, and genetic inheritance',
    url: 'https://example.com/dna-genetics.pdf',
    subCategoryId: 'biology',
    featured: false
  },
  {
    id: 'res-008',
    title: 'Evolution and Natural Selection',
    type: ResourceType.ARTICLE,
    description: 'Darwin\'s theory of evolution and how species adapt over time',
    url: 'https://example.com/articles/evolution',
    subCategoryId: 'biology',
    featured: false
  },
  {
    id: 'res-009',
    title: 'Ecology and Ecosystems',
    type: ResourceType.VIDEO,
    description: 'Understanding the relationships between organisms and their environment',
    url: 'https://www.youtube.com/watch?v=example4',
    embedUrl: 'https://www.youtube.com/embed/example4',
    subCategoryId: 'biology',
    duration: '35:45',
    featured: false
  },
  {
    id: 'res-010',
    title: 'Human Anatomy Overview',
    type: ResourceType.AUDIO,
    description: 'A comprehensive audio guide to human body systems and organs',
    url: 'https://example.com/audio/anatomy.mp3',
    embedUrl: 'https://example.com/audio/anatomy.mp3',
    subCategoryId: 'biology',
    duration: '48:30',
    featured: false
  },

  // Computer Science Resources
  {
    id: 'res-011',
    title: 'Data Structures and Algorithms',
    type: ResourceType.VIDEO,
    description: 'Master fundamental data structures and algorithmic problem-solving techniques',
    url: 'https://www.youtube.com/watch?v=example5',
    embedUrl: 'https://www.youtube.com/embed/example5',
    subCategoryId: 'computer-science',
    duration: '55:10',
    featured: true
  },
  {
    id: 'res-012',
    title: 'Introduction to Python Programming',
    type: ResourceType.PDF,
    description: 'Learn Python from scratch with practical examples and exercises',
    url: 'https://example.com/python-intro.pdf',
    subCategoryId: 'computer-science',
    featured: false
  },
  {
    id: 'res-013',
    title: 'Object-Oriented Programming Principles',
    type: ResourceType.ARTICLE,
    description: 'Understanding classes, objects, inheritance, and polymorphism',
    url: 'https://example.com/articles/oop',
    subCategoryId: 'computer-science',
    featured: false
  },
  {
    id: 'res-014',
    title: 'Database Design Fundamentals',
    type: ResourceType.VIDEO,
    description: 'Learn to design efficient relational databases and write SQL queries',
    url: 'https://www.youtube.com/watch?v=example6',
    embedUrl: 'https://www.youtube.com/embed/example6',
    subCategoryId: 'computer-science',
    duration: '40:25',
    featured: false
  },
  {
    id: 'res-015',
    title: 'Software Engineering Best Practices',
    type: ResourceType.PODCAST,
    description: 'Industry experts discuss design patterns, testing, and code quality',
    url: 'https://example.com/podcasts/software-eng.mp3',
    embedUrl: 'https://example.com/podcasts/software-eng.mp3',
    subCategoryId: 'computer-science',
    duration: '58:00',
    featured: false
  },
  {
    id: 'res-016',
    title: 'Computer Networks Explained',
    type: ResourceType.ARTICLE,
    description: 'How data travels across the internet: protocols, routing, and security',
    url: 'https://example.com/articles/networks',
    subCategoryId: 'computer-science',
    featured: false
  },

  // Astronomy Resources
  {
    id: 'res-017',
    title: 'The Solar System Tour',
    type: ResourceType.VIDEO,
    description: 'Journey through our solar system from the Sun to the outer planets',
    url: 'https://www.youtube.com/watch?v=example7',
    embedUrl: 'https://www.youtube.com/embed/example7',
    subCategoryId: 'astronomy',
    duration: '50:15',
    featured: false
  },
  {
    id: 'res-018',
    title: 'Black Holes and Spacetime',
    type: ResourceType.PDF,
    description: 'Exploring the most mysterious objects in the universe',
    url: 'https://example.com/black-holes.pdf',
    subCategoryId: 'astronomy',
    featured: false
  },
  {
    id: 'res-019',
    title: 'The Big Bang Theory',
    type: ResourceType.ARTICLE,
    description: 'How the universe began and evolved over 13.8 billion years',
    url: 'https://example.com/articles/big-bang',
    subCategoryId: 'astronomy',
    featured: false
  },
  {
    id: 'res-020',
    title: 'Exoplanets and the Search for Life',
    type: ResourceType.VIDEO,
    description: 'Discovering planets beyond our solar system and the possibility of alien life',
    url: 'https://www.youtube.com/watch?v=example8',
    embedUrl: 'https://www.youtube.com/embed/example8',
    subCategoryId: 'astronomy',
    duration: '44:30',
    featured: false
  },
  {
    id: 'res-021',
    title: 'Stargazing for Beginners',
    type: ResourceType.AUDIO,
    description: 'Learn to identify constellations and navigate the night sky',
    url: 'https://example.com/audio/stargazing.mp3',
    embedUrl: 'https://example.com/audio/stargazing.mp3',
    subCategoryId: 'astronomy',
    duration: '36:45',
    featured: false
  },

  // Ancient History Resources
  {
    id: 'res-022',
    title: 'Ancient Egypt: Pharaohs and Pyramids',
    type: ResourceType.VIDEO,
    description: 'Discover the civilization that built the pyramids and ruled for millennia',
    url: 'https://www.youtube.com/watch?v=example9',
    embedUrl: 'https://www.youtube.com/embed/example9',
    subCategoryId: 'ancient-history',
    duration: '48:20',
    featured: true
  },
  {
    id: 'res-023',
    title: 'The Roman Empire',
    type: ResourceType.PDF,
    description: 'From republic to empire: the rise and fall of Rome',
    url: 'https://example.com/roman-empire.pdf',
    subCategoryId: 'ancient-history',
    featured: false
  },
  {
    id: 'res-024',
    title: 'Ancient Greece and Democracy',
    type: ResourceType.ARTICLE,
    description: 'The birthplace of Western philosophy, democracy, and culture',
    url: 'https://example.com/articles/ancient-greece',
    subCategoryId: 'ancient-history',
    featured: false
  },
  {
    id: 'res-025',
    title: 'Mesopotamia: Cradle of Civilization',
    type: ResourceType.VIDEO,
    description: 'The first cities, writing systems, and empires in human history',
    url: 'https://www.youtube.com/watch?v=example10',
    embedUrl: 'https://www.youtube.com/embed/example10',
    subCategoryId: 'ancient-history',
    duration: '41:15',
    featured: false
  },
  {
    id: 'res-026',
    title: 'Ancient China: Dynasties and Innovations',
    type: ResourceType.PODCAST,
    description: 'Exploring Chinese history from the Shang Dynasty to the Han',
    url: 'https://example.com/podcasts/ancient-china.mp3',
    embedUrl: 'https://example.com/podcasts/ancient-china.mp3',
    subCategoryId: 'ancient-history',
    duration: '54:30',
    featured: false
  },

  // Medieval History Resources
  {
    id: 'res-027',
    title: 'The Crusades',
    type: ResourceType.VIDEO,
    description: 'Religious wars between Christians and Muslims in the Holy Land',
    url: 'https://www.youtube.com/watch?v=example11',
    embedUrl: 'https://www.youtube.com/embed/example11',
    subCategoryId: 'medieval-history',
    duration: '52:40',
    featured: false
  },
  {
    id: 'res-028',
    title: 'Feudalism and Medieval Society',
    type: ResourceType.PDF,
    description: 'Understanding the social hierarchy and economic system of the Middle Ages',
    url: 'https://example.com/feudalism.pdf',
    subCategoryId: 'medieval-history',
    featured: false
  },
  {
    id: 'res-029',
    title: 'The Black Death',
    type: ResourceType.ARTICLE,
    description: 'How the plague transformed Europe in the 14th century',
    url: 'https://example.com/articles/black-death',
    subCategoryId: 'medieval-history',
    featured: false
  },
  {
    id: 'res-030',
    title: 'Knights and Chivalry',
    type: ResourceType.VIDEO,
    description: 'The code of honor, warfare, and daily life of medieval knights',
    url: 'https://www.youtube.com/watch?v=example12',
    embedUrl: 'https://www.youtube.com/embed/example12',
    subCategoryId: 'medieval-history',
    duration: '39:50',
    featured: false
  },
  {
    id: 'res-031',
    title: 'Medieval Castles and Architecture',
    type: ResourceType.AUDIO,
    description: 'The engineering and design of medieval fortifications',
    url: 'https://example.com/audio/castles.mp3',
    embedUrl: 'https://example.com/audio/castles.mp3',
    subCategoryId: 'medieval-history',
    duration: '43:20',
    featured: false
  },

  // Modern History Resources
  {
    id: 'res-032',
    title: 'The Industrial Revolution',
    type: ResourceType.VIDEO,
    description: 'How steam power and factories transformed society',
    url: 'https://www.youtube.com/watch?v=example13',
    embedUrl: 'https://www.youtube.com/embed/example13',
    subCategoryId: 'modern-history',
    duration: '46:30',
    featured: false
  },
  {
    id: 'res-033',
    title: 'The French Revolution',
    type: ResourceType.PDF,
    description: 'Liberty, equality, fraternity: the revolution that changed Europe',
    url: 'https://example.com/french-revolution.pdf',
    subCategoryId: 'modern-history',
    featured: false
  },
  {
    id: 'res-034',
    title: 'The Cold War Era',
    type: ResourceType.ARTICLE,
    description: 'Tensions between superpowers from 1947 to 1991',
    url: 'https://example.com/articles/cold-war',
    subCategoryId: 'modern-history',
    featured: false
  },
  {
    id: 'res-035',
    title: 'The Space Race',
    type: ResourceType.VIDEO,
    description: 'Competition between the US and USSR to conquer space',
    url: 'https://www.youtube.com/watch?v=example14',
    embedUrl: 'https://www.youtube.com/embed/example14',
    subCategoryId: 'modern-history',
    duration: '51:15',
    featured: false
  },
  {
    id: 'res-036',
    title: 'Civil Rights Movements',
    type: ResourceType.PODCAST,
    description: 'The fight for equality and justice in the 20th century',
    url: 'https://example.com/podcasts/civil-rights.mp3',
    embedUrl: 'https://example.com/podcasts/civil-rights.mp3',
    subCategoryId: 'modern-history',
    duration: '57:45',
    featured: false
  },
  {
    id: 'res-037',
    title: 'The Digital Revolution',
    type: ResourceType.ARTICLE,
    description: 'How computers and the internet transformed modern life',
    url: 'https://example.com/articles/digital-revolution',
    subCategoryId: 'modern-history',
    featured: false
  },

  // World Wars Resources
  {
    id: 'res-038',
    title: 'World War I: The Great War',
    type: ResourceType.VIDEO,
    description: 'Causes, battles, and consequences of the First World War',
    url: 'https://www.youtube.com/watch?v=example15',
    embedUrl: 'https://www.youtube.com/embed/example15',
    subCategoryId: 'world-wars',
    duration: '58:20',
    featured: true
  },
  {
    id: 'res-039',
    title: 'World War II: A Global Conflict',
    type: ResourceType.PDF,
    description: 'Comprehensive overview of WWII from 1939 to 1945',
    url: 'https://example.com/wwii.pdf',
    subCategoryId: 'world-wars',
    featured: false
  },
  {
    id: 'res-040',
    title: 'The Holocaust',
    type: ResourceType.ARTICLE,
    description: 'Remembering the victims and understanding the tragedy',
    url: 'https://example.com/articles/holocaust',
    subCategoryId: 'world-wars',
    featured: false
  },
  {
    id: 'res-041',
    title: 'D-Day and the Liberation of Europe',
    type: ResourceType.VIDEO,
    description: 'The Allied invasion of Normandy and the push to Berlin',
    url: 'https://www.youtube.com/watch?v=example16',
    embedUrl: 'https://www.youtube.com/embed/example16',
    subCategoryId: 'world-wars',
    duration: '49:35',
    featured: false
  },
  {
    id: 'res-042',
    title: 'The Pacific Theater',
    type: ResourceType.AUDIO,
    description: 'Naval battles and island campaigns in the Pacific War',
    url: 'https://example.com/audio/pacific-war.mp3',
    embedUrl: 'https://example.com/audio/pacific-war.mp3',
    subCategoryId: 'world-wars',
    duration: '55:10',
    featured: false
  },

  // Visual Arts Resources
  {
    id: 'res-043',
    title: 'Renaissance Art Masters',
    type: ResourceType.VIDEO,
    description: 'Leonardo, Michelangelo, and Raphael: the giants of Renaissance art',
    url: 'https://www.youtube.com/watch?v=example17',
    embedUrl: 'https://www.youtube.com/embed/example17',
    subCategoryId: 'visual-arts',
    duration: '44:25',
    featured: true
  },
  {
    id: 'res-044',
    title: 'Impressionism and Modern Art',
    type: ResourceType.PDF,
    description: 'From Monet to Picasso: the evolution of modern painting',
    url: 'https://example.com/impressionism.pdf',
    subCategoryId: 'visual-arts',
    featured: false
  },
  {
    id: 'res-045',
    title: 'Color Theory for Artists',
    type: ResourceType.ARTICLE,
    description: 'Understanding color relationships and their emotional impact',
    url: 'https://example.com/articles/color-theory',
    subCategoryId: 'visual-arts',
    featured: false
  },
  {
    id: 'res-046',
    title: 'Sculpture Through the Ages',
    type: ResourceType.VIDEO,
    description: 'From ancient Greek statues to contemporary installations',
    url: 'https://www.youtube.com/watch?v=example18',
    embedUrl: 'https://www.youtube.com/embed/example18',
    subCategoryId: 'visual-arts',
    duration: '41:50',
    featured: false
  },
  {
    id: 'res-047',
    title: 'Photography as Art',
    type: ResourceType.PODCAST,
    description: 'The evolution of photography from documentation to fine art',
    url: 'https://example.com/podcasts/photography.mp3',
    embedUrl: 'https://example.com/podcasts/photography.mp3',
    subCategoryId: 'visual-arts',
    duration: '47:30',
    featured: false
  },

  // Music Resources
  {
    id: 'res-048',
    title: 'Classical Music Fundamentals',
    type: ResourceType.VIDEO,
    description: 'Introduction to classical music periods and composers',
    url: 'https://www.youtube.com/watch?v=example19',
    embedUrl: 'https://www.youtube.com/embed/example19',
    subCategoryId: 'music',
    duration: '50:40',
    featured: false
  },
  {
    id: 'res-049',
    title: 'Music Theory Basics',
    type: ResourceType.PDF,
    description: 'Learn to read music, understand scales, and compose melodies',
    url: 'https://example.com/music-theory.pdf',
    subCategoryId: 'music',
    featured: false
  },
  {
    id: 'res-050',
    title: 'Jazz: America\'s Original Art Form',
    type: ResourceType.ARTICLE,
    description: 'The history and evolution of jazz from New Orleans to bebop',
    url: 'https://example.com/articles/jazz',
    subCategoryId: 'music',
    featured: false
  },
  {
    id: 'res-051',
    title: 'The Beatles and Rock Revolution',
    type: ResourceType.VIDEO,
    description: 'How four lads from Liverpool changed music forever',
    url: 'https://www.youtube.com/watch?v=example20',
    embedUrl: 'https://www.youtube.com/embed/example20',
    subCategoryId: 'music',
    duration: '53:15',
    featured: false
  },
  {
    id: 'res-052',
    title: 'World Music Traditions',
    type: ResourceType.AUDIO,
    description: 'Exploring musical traditions from around the globe',
    url: 'https://example.com/audio/world-music.mp3',
    embedUrl: 'https://example.com/audio/world-music.mp3',
    subCategoryId: 'music',
    duration: '46:20',
    featured: false
  },
  {
    id: 'res-053',
    title: 'Electronic Music Production',
    type: ResourceType.PODCAST,
    description: 'Creating music with synthesizers and digital audio workstations',
    url: 'https://example.com/podcasts/electronic-music.mp3',
    embedUrl: 'https://example.com/podcasts/electronic-music.mp3',
    subCategoryId: 'music',
    duration: '51:45',
    featured: false
  },

  // Literature Resources
  {
    id: 'res-054',
    title: 'Shakespeare: Life and Works',
    type: ResourceType.VIDEO,
    description: 'Exploring the plays and sonnets of the Bard of Avon',
    url: 'https://www.youtube.com/watch?v=example21',
    embedUrl: 'https://www.youtube.com/embed/example21',
    subCategoryId: 'literature',
    duration: '48:30',
    featured: false
  },
  {
    id: 'res-055',
    title: 'Classic Novels You Should Read',
    type: ResourceType.PDF,
    description: 'A guide to essential works of world literature',
    url: 'https://example.com/classic-novels.pdf',
    subCategoryId: 'literature',
    featured: false
  },
  {
    id: 'res-056',
    title: 'Poetry Analysis and Appreciation',
    type: ResourceType.ARTICLE,
    description: 'Understanding metaphor, meter, and meaning in poetry',
    url: 'https://example.com/articles/poetry',
    subCategoryId: 'literature',
    featured: false
  },
  {
    id: 'res-057',
    title: 'Modern American Literature',
    type: ResourceType.VIDEO,
    description: 'From Hemingway to Morrison: 20th century American writers',
    url: 'https://www.youtube.com/watch?v=example22',
    embedUrl: 'https://www.youtube.com/embed/example22',
    subCategoryId: 'literature',
    duration: '45:55',
    featured: false
  },
  {
    id: 'res-058',
    title: 'Creative Writing Workshop',
    type: ResourceType.AUDIO,
    description: 'Tips and techniques for crafting compelling stories',
    url: 'https://example.com/audio/creative-writing.mp3',
    embedUrl: 'https://example.com/audio/creative-writing.mp3',
    subCategoryId: 'literature',
    duration: '52:30',
    featured: false
  },

  // Artificial Intelligence Resources
  {
    id: 'res-059',
    title: 'Introduction to Machine Learning',
    type: ResourceType.VIDEO,
    description: 'Understanding supervised, unsupervised, and reinforcement learning',
    url: 'https://www.youtube.com/watch?v=example23',
    embedUrl: 'https://www.youtube.com/embed/example23',
    subCategoryId: 'artificial-intelligence',
    duration: '56:20',
    featured: true
  },
  {
    id: 'res-060',
    title: 'Neural Networks Explained',
    type: ResourceType.PDF,
    description: 'How artificial neural networks learn and make predictions',
    url: 'https://example.com/neural-networks.pdf',
    subCategoryId: 'artificial-intelligence',
    featured: false
  },
  {
    id: 'res-061',
    title: 'AI Ethics and Society',
    type: ResourceType.ARTICLE,
    description: 'The moral implications of artificial intelligence',
    url: 'https://example.com/articles/ai-ethics',
    subCategoryId: 'artificial-intelligence',
    featured: false
  },
  {
    id: 'res-062',
    title: 'Natural Language Processing',
    type: ResourceType.VIDEO,
    description: 'Teaching computers to understand and generate human language',
    url: 'https://www.youtube.com/watch?v=example24',
    embedUrl: 'https://www.youtube.com/embed/example24',
    subCategoryId: 'artificial-intelligence',
    duration: '49:40',
    featured: false
  },
  {
    id: 'res-063',
    title: 'Computer Vision Applications',
    type: ResourceType.PODCAST,
    description: 'How AI systems see and interpret visual information',
    url: 'https://example.com/podcasts/computer-vision.mp3',
    embedUrl: 'https://example.com/podcasts/computer-vision.mp3',
    subCategoryId: 'artificial-intelligence',
    duration: '54:15',
    featured: false
  },

  // Web Development Resources
  {
    id: 'res-064',
    title: 'HTML and CSS Fundamentals',
    type: ResourceType.VIDEO,
    description: 'Building the structure and style of modern websites',
    url: 'https://www.youtube.com/watch?v=example25',
    embedUrl: 'https://www.youtube.com/embed/example25',
    subCategoryId: 'web-development',
    duration: '47:30',
    featured: false
  },
  {
    id: 'res-065',
    title: 'JavaScript: The Complete Guide',
    type: ResourceType.PDF,
    description: 'From basics to advanced concepts in modern JavaScript',
    url: 'https://example.com/javascript-guide.pdf',
    subCategoryId: 'web-development',
    featured: false
  },
  {
    id: 'res-066',
    title: 'React for Beginners',
    type: ResourceType.ARTICLE,
    description: 'Building interactive user interfaces with React',
    url: 'https://example.com/articles/react',
    subCategoryId: 'web-development',
    featured: false
  },
  {
    id: 'res-067',
    title: 'Responsive Web Design',
    type: ResourceType.VIDEO,
    description: 'Creating websites that work on all devices',
    url: 'https://www.youtube.com/watch?v=example26',
    embedUrl: 'https://www.youtube.com/embed/example26',
    subCategoryId: 'web-development',
    duration: '42:50',
    featured: false
  },
  {
    id: 'res-068',
    title: 'Backend Development with Node.js',
    type: ResourceType.AUDIO,
    description: 'Building server-side applications with JavaScript',
    url: 'https://example.com/audio/nodejs.mp3',
    embedUrl: 'https://example.com/audio/nodejs.mp3',
    subCategoryId: 'web-development',
    duration: '50:25',
    featured: false
  },
  {
    id: 'res-069',
    title: 'Web Performance Optimization',
    type: ResourceType.PODCAST,
    description: 'Making websites faster and more efficient',
    url: 'https://example.com/podcasts/web-performance.mp3',
    embedUrl: 'https://example.com/podcasts/web-performance.mp3',
    subCategoryId: 'web-development',
    duration: '48:40',
    featured: false
  },

  // Cybersecurity Resources
  {
    id: 'res-070',
    title: 'Cybersecurity Fundamentals',
    type: ResourceType.VIDEO,
    description: 'Protecting systems, networks, and data from cyber threats',
    url: 'https://www.youtube.com/watch?v=example27',
    embedUrl: 'https://www.youtube.com/embed/example27',
    subCategoryId: 'cybersecurity',
    duration: '51:20',
    featured: false
  },
  {
    id: 'res-071',
    title: 'Ethical Hacking Guide',
    type: ResourceType.PDF,
    description: 'Learn penetration testing and vulnerability assessment',
    url: 'https://example.com/ethical-hacking.pdf',
    subCategoryId: 'cybersecurity',
    featured: false
  },
  {
    id: 'res-072',
    title: 'Cryptography Explained',
    type: ResourceType.ARTICLE,
    description: 'How encryption keeps your data secure',
    url: 'https://example.com/articles/cryptography',
    subCategoryId: 'cybersecurity',
    featured: false
  },
  {
    id: 'res-073',
    title: 'Network Security Best Practices',
    type: ResourceType.VIDEO,
    description: 'Firewalls, VPNs, and intrusion detection systems',
    url: 'https://www.youtube.com/watch?v=example28',
    embedUrl: 'https://www.youtube.com/embed/example28',
    subCategoryId: 'cybersecurity',
    duration: '46:15',
    featured: false
  },
  {
    id: 'res-074',
    title: 'Social Engineering Attacks',
    type: ResourceType.AUDIO,
    description: 'Understanding psychological manipulation in cybercrime',
    url: 'https://example.com/audio/social-engineering.mp3',
    embedUrl: 'https://example.com/audio/social-engineering.mp3',
    subCategoryId: 'cybersecurity',
    duration: '44:50',
    featured: false
  },

  // Robotics Resources
  {
    id: 'res-075',
    title: 'Introduction to Robotics',
    type: ResourceType.VIDEO,
    description: 'Sensors, actuators, and control systems in modern robots',
    url: 'https://www.youtube.com/watch?v=example29',
    embedUrl: 'https://www.youtube.com/embed/example29',
    subCategoryId: 'robotics',
    duration: '53:30',
    featured: false
  },
  {
    id: 'res-076',
    title: 'Arduino Programming for Robotics',
    type: ResourceType.PDF,
    description: 'Building and programming robots with Arduino',
    url: 'https://example.com/arduino-robotics.pdf',
    subCategoryId: 'robotics',
    featured: false
  },
  {
    id: 'res-077',
    title: 'Autonomous Vehicles',
    type: ResourceType.ARTICLE,
    description: 'How self-driving cars perceive and navigate the world',
    url: 'https://example.com/articles/autonomous-vehicles',
    subCategoryId: 'robotics',
    featured: false
  },
  {
    id: 'res-078',
    title: 'Industrial Robotics',
    type: ResourceType.VIDEO,
    description: 'Robots in manufacturing and automation',
    url: 'https://www.youtube.com/watch?v=example30',
    embedUrl: 'https://www.youtube.com/embed/example30',
    subCategoryId: 'robotics',
    duration: '48:45',
    featured: false
  },
  {
    id: 'res-079',
    title: 'Robot Operating System (ROS)',
    type: ResourceType.PODCAST,
    description: 'The software framework powering modern robotics',
    url: 'https://example.com/podcasts/ros.mp3',
    embedUrl: 'https://example.com/podcasts/ros.mp3',
    subCategoryId: 'robotics',
    duration: '55:20',
    featured: false
  },
  {
    id: 'res-080',
    title: 'Humanoid Robots and AI',
    type: ResourceType.ARTICLE,
    description: 'The future of human-robot interaction',
    url: 'https://example.com/articles/humanoid-robots',
    subCategoryId: 'robotics',
    featured: false
  }
];
