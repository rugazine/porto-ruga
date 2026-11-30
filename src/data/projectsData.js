// Data project yang dapat digunakan di berbagai komponen
export const projectsData = [
  {
    id: 1,
    title: 'Campaign Coffee - Food Ordering System',
    description: 'A complete food ordering system with user app for online ordering and admin app for business management.',
    longDescription: 'A comprehensive food ordering system consisting of two applications: a user-facing mobile app for customers to order food and beverages online, and an admin dashboard for business owners to manage operations. The user app features online ordering with delivery and pickup options, real-time order tracking, and a user-friendly interface. The admin app provides order management, product management, inventory control, and real-time sales analytics.',
    image: require('../assets/images/campaigncoffee.png'),
    category: 'app',
    technologies: ['Flutter', 'Dart', 'Laravel', 'MySQL'],
    liveUrl: 'https://lnkd.in/p/gvbtRvUA',
    githubUrl: 'https://github.com/rugazine/campaign-coffee',
    features: [
      { title: 'User App - Online Ordering', description: 'Order food and beverages online with delivery/pickup options' },
      { title: 'Order Tracking', description: 'Real-time order tracking from kitchen to delivery' },
      { title: 'Delivery & Pickup', description: 'Choose between delivery service or self-pickup' },
      { title: 'Admin Dashboard', description: 'Comprehensive admin panel for business management' },
      { title: 'Order Management', description: 'Receive and manage incoming orders efficiently' },
      { title: 'Product Management', description: 'Add, edit, and manage menu items and inventory' },
      { title: 'Real-time Analytics', description: 'Live sales data and business performance metrics' },
      { title: 'Inventory Control', description: 'Track and manage stock levels automatically' }
    ],
    screenshots: [
      'camapignprev.png'
    ]
  },
  {
    id: 2,
    title: 'Spotify Clone App',
    description: 'A Spotify UI clone with playlist creation and song management features.',
    longDescription: 'A Spotify interface clone that replicates the visual design and user experience of the original app. The application focuses on the core music management features including creating custom playlists, adding songs to playlists, and browsing music library. Built as a frontend demonstration without backend authentication, it showcases modern UI/UX design principles and interactive music player interface.',
    image: require('../assets/images/spotify.png'),
    category: 'app',
    technologies: ['Flutter', 'Dart', 'Provider'],
    liveUrl: 'https://lnkd.in/p/gd3tv93p',
    githubUrl: 'https://github.com/rugazine/spotify-clone',
    features: [
      { title: 'UI Clone', description: 'Exact replica of Spotify\'s visual design and layout' },
      { title: 'Playlist Creation', description: 'Create and manage custom playlists' },
      { title: 'Song Management', description: 'Add and remove songs from playlists' },
      { title: 'Music Library', description: 'Browse and organize music collection' },
      { title: 'Responsive Design', description: 'Fully responsive design that works on all devices' },
      { title: 'Interactive Interface', description: 'Smooth animations and hover effects' }
    ],
    screenshots: [
      'spotifyprev.png'
    ]
  },
  {
    id: 3,
    title: 'Expense Tracker',
    description: 'A simple expense tracking app to monitor daily spending and monthly budget overview.',
    longDescription: 'A straightforward expense tracking application that helps users monitor their daily spending habits and view monthly expense summaries. The app allows users to add daily expenses with categories, track spending patterns, and get a clear overview of how much money they spend each month. Built with Flutter for cross-platform mobile development and Firebase for data storage.',
    image: require('../assets/images/expensetracker.png'),
    category: 'app',
    technologies: ['Flutter', 'Dart', 'Firebase'],
    liveUrl: 'https://lnkd.in/p/gz8GhyYK',
    githubUrl: 'https://github.com/rugazine/expense-tracker',
    features: [
      { title: 'Daily Expense Tracking', description: 'Add and categorize daily expenses easily' },
      { title: 'Monthly Overview', description: 'View total spending for each month' },
      { title: 'Category Management', description: 'Organize expenses by categories' },
      { title: 'Simple Interface', description: 'Clean and intuitive user interface' },
      { title: 'Data Persistence', description: 'Store expense data securely in Firebase' },
      { title: 'Cross-platform', description: 'Works on both iOS and Android devices' }
    ],
    screenshots: [
      'expensepreview.png'
    ]
  },
  {
    id: 4,
    title: 'Calculator App',
    description: 'A geometry calculator for calculating area and volume of 2D and 3D shapes.',
    longDescription: 'A specialized calculator application designed for geometry calculations, including area calculations for 2D shapes (squares, rectangles, triangles, circles) and volume calculations for 3D shapes (cubes, cuboids, spheres, cylinders). The app provides an intuitive interface for students and professionals to quickly calculate geometric measurements with accurate formulas.',
    image: require('../assets/images/calculator.png'),
    category: 'app',
    technologies: ['Android Studio', 'Java'],
    liveUrl: 'https://www.linkedin.com/in/ruga-zinedine-airinka-3ab0b6299',
    githubUrl: 'https://github.com/rugazine/calculator-app',
    features: [
      { title: '2D Shape Calculator', description: 'Calculate area of squares, rectangles, triangles, circles' },
      { title: '3D Shape Calculator', description: 'Calculate volume of cubes, cuboids, spheres, cylinders' },
      { title: 'Formula Display', description: 'Shows the mathematical formulas used for calculations' },
      { title: 'Input Validation', description: 'Validates user input to ensure accurate results' },
      { title: 'Clean Interface', description: 'Simple and easy-to-use calculator interface' },
      { title: 'Educational Tool', description: 'Great for students learning geometry' }
    ],
    screenshots: [
      'calcuprev.png'
    ]
  },
  {
    id: 5,
    title: 'Portfolio Website',
    description: 'A modern portfolio website showcasing projects and skills with smooth animations.',
    longDescription: 'A sleek and modern portfolio website designed to showcase my projects, skills, and professional experience. The site features smooth animations, responsive design, and an intuitive navigation system. Built with performance and user experience in mind, it loads quickly and provides an engaging way for visitors to learn about my work.',
    image: require('../assets/images/portofolioweb.png'),
    category: 'web',
    technologies: ['React', 'MongoDB'],
    liveUrl: 'https://rugazinedine.my.id/',
    githubUrl: 'https://github.com/rugazine/portfolio',
    features: [
      { title: 'Rich Text Editor', description: 'Advanced rich text editor with formatting and media support' },
      { title: 'User Management', description: 'Complete user authentication and profile management system' },
      { title: 'Comment System', description: 'Interactive comment system with moderation capabilities' },
      { title: 'Content Organization', description: 'Flexible category and tag management for content organization' },
      { title: 'SEO Features', description: 'Built-in SEO optimization tools and meta tag management' },
      { title: 'Social Integration', description: 'Social media sharing and integration features' }
    ],
    screenshots: [
      'portoprev.png'
    ]
  },
  {
    id: 6,
    title: 'Pet Education',
    description: 'An educational website about pet care and responsible pet ownership.',
    longDescription: 'A simple educational website designed to raise awareness about proper pet care and responsible pet ownership. The website features informative content about pet care, health and wellness, and practical tips for being a responsible pet owner. It serves as an educational resource for users to learn about pet responsibility and animal welfare.',
    image: require('../assets/images/peteducation.png'),
    category: 'web',
    technologies: ['JavaScript'],
    liveUrl: 'https://pet-education.netlify.app/',
    githubUrl: 'https://github.com/rugazine/pet-education',
    features: [
      { title: 'Educational Content', description: 'Informative articles about pet care and responsible ownership' },
      { title: 'Simple Interface', description: 'Clean and easy-to-navigate website design' },
      { title: 'Responsive Design', description: 'Works well on desktop and mobile devices' },
      { title: 'Static Content', description: 'Fast-loading static website with educational information' },
      { title: 'Pet Care Tips', description: 'Practical tips for proper pet care and maintenance' },
      { title: 'Easy Maintenance', description: 'Simple structure for easy updates' }
    ],
    screenshots: [
      'animalprev.png'
    ]
  },
  {
    id: 7,
    title: 'Music Education',
    description: 'A simple educational website about music theory and learning.',
    longDescription: 'A basic educational website that provides information about music theory, learning resources, and educational content for music enthusiasts. The website serves as a simple platform for users to access music education materials, learn about different musical concepts, and find resources for further learning.',
    image: require('../assets/images/musiceducation.png'),
    category: 'web',
    technologies: ['JavaScript'],
    liveUrl: 'https://music-education-ruga.netlify.app/',
    githubUrl: 'https://github.com/rugazine/music-education',
    features: [
      { title: 'Music Theory Content', description: 'Basic information about music theory and concepts' },
      { title: 'Learning Resources', description: 'Links and references to music learning materials' },
      { title: 'Simple Navigation', description: 'Easy-to-use navigation structure' },
      { title: 'Responsive Layout', description: 'Mobile-friendly design for all devices' },
      { title: 'Static Information', description: 'Fast-loading website with educational content' },
      { title: 'Easy to Update', description: 'Simple structure for content updates' }
    ],
    screenshots: [
      'musicprev.png'
    ]
  }
];

// Fungsi helper untuk mendapatkan project berdasarkan ID
export const getProjectById = (id) => {
  return projectsData.find(project => project.id === parseInt(id));
};

// Fungsi helper untuk mendapatkan project berdasarkan kategori
export const getProjectsByCategory = (category) => {
  if (category === 'all') return projectsData;
  return projectsData.filter(project => project.category === category);
};

// Fungsi helper untuk mendapatkan project terkait (exclude current project)
export const getRelatedProjects = (currentProjectId, limit = 3) => {
  return projectsData
    .filter(project => project.id !== parseInt(currentProjectId))
    .slice(0, limit);
};