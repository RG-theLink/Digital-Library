import { Category } from '../types/category';

export const categories: Category[] = [
  {
    id: 'science',
    name: 'Science & Technology',
    slug: 'science-technology',
    description: 'Explore the natural world and technological innovation',
    imageUrl: '/images/categories/science.jpg',
    subCategories: [
      {
        id: 'physics',
        name: 'Physics',
        slug: 'physics',
        description: 'Study of matter, energy, and the fundamental forces',
        icon: 'atom',
        categoryId: 'science'
      },
      {
        id: 'biology',
        name: 'Biology',
        slug: 'biology',
        description: 'Explore living organisms and life processes',
        icon: 'dna',
        categoryId: 'science'
      },
      {
        id: 'computer-science',
        name: 'Computer Science',
        slug: 'computer-science',
        description: 'Programming, algorithms, and computational thinking',
        icon: 'code',
        categoryId: 'science'
      },
      {
        id: 'astronomy',
        name: 'Astronomy',
        slug: 'astronomy',
        description: 'Study of celestial objects and the universe',
        icon: 'telescope',
        categoryId: 'science'
      }
    ]
  },
  {
    id: 'history',
    name: 'History',
    slug: 'history',
    description: 'Journey through time and discover human civilization',
    imageUrl: '/images/categories/history.jpg',
    subCategories: [
      {
        id: 'ancient-history',
        name: 'Ancient History',
        slug: 'ancient-history',
        description: 'Civilizations from prehistory to the fall of Rome',
        icon: 'columns',
        categoryId: 'history'
      },
      {
        id: 'medieval-history',
        name: 'Medieval History',
        slug: 'medieval-history',
        description: 'The Middle Ages from 500 to 1500 CE',
        icon: 'castle',
        categoryId: 'history'
      },
      {
        id: 'modern-history',
        name: 'Modern History',
        slug: 'modern-history',
        description: 'From the Renaissance to the present day',
        icon: 'clock',
        categoryId: 'history'
      },
      {
        id: 'world-wars',
        name: 'World Wars',
        slug: 'world-wars',
        description: 'The great conflicts of the 20th century',
        icon: 'globe',
        categoryId: 'history'
      }
    ]
  },
  {
    id: 'arts',
    name: 'Arts & Culture',
    slug: 'arts-culture',
    description: 'Discover creativity, expression, and cultural heritage',
    imageUrl: '/images/categories/arts.jpg',
    subCategories: [
      {
        id: 'visual-arts',
        name: 'Visual Arts',
        slug: 'visual-arts',
        description: 'Painting, sculpture, and visual expression',
        icon: 'palette',
        categoryId: 'arts'
      },
      {
        id: 'music',
        name: 'Music',
        slug: 'music',
        description: 'Theory, history, and appreciation of music',
        icon: 'music-note',
        categoryId: 'arts'
      },
      {
        id: 'literature',
        name: 'Literature',
        slug: 'literature',
        description: 'Classic and contemporary written works',
        icon: 'book',
        categoryId: 'arts'
      }
    ]
  },
  {
    id: 'technology',
    name: 'Technology',
    slug: 'technology',
    description: 'Innovation, engineering, and the digital age',
    imageUrl: '/images/categories/technology.jpg',
    subCategories: [
      {
        id: 'artificial-intelligence',
        name: 'Artificial Intelligence',
        slug: 'artificial-intelligence',
        description: 'Machine learning, neural networks, and AI applications',
        icon: 'brain',
        categoryId: 'technology'
      },
      {
        id: 'web-development',
        name: 'Web Development',
        slug: 'web-development',
        description: 'Building modern web applications and sites',
        icon: 'window',
        categoryId: 'technology'
      },
      {
        id: 'cybersecurity',
        name: 'Cybersecurity',
        slug: 'cybersecurity',
        description: 'Protecting systems and data from threats',
        icon: 'shield',
        categoryId: 'technology'
      },
      {
        id: 'robotics',
        name: 'Robotics',
        slug: 'robotics',
        description: 'Design and programming of robotic systems',
        icon: 'robot',
        categoryId: 'technology'
      }
    ]
  }
];
