import { Project } from '../types';

export const projects: Project[] = [
  {
    id: 'ecommerce-platform',
    title: 'E-commerce Platform Modernization',
    client: 'RetailTech Solutions',
    description: 'Complete modernization of legacy e-commerce platform with improved performance and user experience.',
    challenge: 'The client had an outdated e-commerce platform that was slow, difficult to maintain, and provided poor user experience. The system could not handle peak traffic and lacked modern features.',
    solution: 'We rebuilt the entire platform using React, Node.js, and microservices architecture. Implemented modern payment processing, inventory management, and analytics dashboard.',
    results: [
      '300% improvement in page load times',
      '150% increase in conversion rates',
      '99.9% uptime during peak seasons',
      'Reduced maintenance costs by 60%'
    ],
    technologies: ['React', 'Node.js', 'PostgreSQL', 'Redis', 'AWS', 'Stripe', 'Docker'],
    images: ['/images/projects/ecommerce-1.jpg', '/images/projects/ecommerce-2.jpg'],
    liveUrl: 'https://retailtech-demo.com',
    duration: '6 months',
    teamSize: 5,
    featured: true
  },
  {
    id: 'healthcare-management',
    title: 'Healthcare Management System',
    client: 'MedCare Clinic',
    description: 'Comprehensive healthcare management system for patient records, appointments, and billing.',
    challenge: 'Manual paper-based processes were causing inefficiencies, errors, and compliance issues. The clinic needed a digital solution to streamline operations.',
    solution: 'Developed a secure, HIPAA-compliant web application with patient portal, appointment scheduling, electronic health records, and integrated billing system.',
    results: [
      '80% reduction in administrative time',
      '95% improvement in appointment scheduling efficiency',
      '100% compliance with healthcare regulations',
      'Enhanced patient satisfaction scores'
    ],
    technologies: ['React', 'Python', 'Django', 'PostgreSQL', 'AWS', 'HIPAA Compliance'],
    images: ['/images/projects/healthcare-1.jpg', '/images/projects/healthcare-2.jpg'],
    duration: '8 months',
    teamSize: 4,
    featured: true
  },
  {
    id: 'fintech-mobile-app',
    title: 'Mobile Banking Application',
    client: 'NeoBank Financial',
    description: 'Secure mobile banking application with advanced features and intuitive user interface.',
    challenge: 'Traditional banking apps were complex and lacked modern features. The client wanted to provide a superior mobile banking experience to attract younger customers.',
    solution: 'Built a React Native mobile app with biometric authentication, real-time notifications, budgeting tools, and seamless money transfers.',
    results: [
      '200% increase in mobile app adoption',
      '4.8/5 app store rating',
      '50% reduction in customer support calls',
      'Successful launch in 3 countries'
    ],
    technologies: ['React Native', 'Node.js', 'MongoDB', 'Firebase', 'Plaid API', 'Biometric Auth'],
    images: ['/images/projects/fintech-1.jpg', '/images/projects/fintech-2.jpg'],
    liveUrl: 'https://neobank-app.com',
    duration: '10 months',
    teamSize: 6,
    featured: true
  },
  {
    id: 'logistics-optimization',
    title: 'AI-Powered Logistics Platform',
    client: 'LogiFlow Systems',
    description: 'Machine learning platform for route optimization and predictive maintenance in logistics.',
    challenge: 'Inefficient route planning and unexpected vehicle breakdowns were causing significant costs and delays in delivery operations.',
    solution: 'Implemented AI algorithms for route optimization, predictive maintenance models, and real-time tracking dashboard with automated alerts.',
    results: [
      '35% reduction in fuel costs',
      '60% decrease in vehicle downtime',
      '25% improvement in delivery times',
      'ROI achieved within 8 months'
    ],
    technologies: ['Python', 'TensorFlow', 'React', 'PostgreSQL', 'AWS', 'IoT Sensors', 'Machine Learning'],
    images: ['/images/projects/logistics-1.jpg', '/images/projects/logistics-2.jpg'],
    duration: '12 months',
    teamSize: 7,
    featured: false
  },
  {
    id: 'education-platform',
    title: 'Online Learning Management System',
    client: 'EduTech Academy',
    description: 'Comprehensive e-learning platform with interactive courses, assessments, and progress tracking.',
    challenge: 'The educational institution needed to transition to online learning with engaging content delivery and robust assessment capabilities.',
    solution: 'Created a full-featured LMS with video streaming, interactive quizzes, progress analytics, and integrated communication tools.',
    results: [
      '500+ courses successfully migrated',
      '10,000+ active students enrolled',
      '90% student satisfaction rate',
      'Seamless remote learning transition'
    ],
    technologies: ['React', 'Node.js', 'MongoDB', 'AWS S3', 'WebRTC', 'Socket.io', 'Chart.js'],
    images: ['/images/projects/education-1.jpg', '/images/projects/education-2.jpg'],
    liveUrl: 'https://edutech-academy.com',
    duration: '9 months',
    teamSize: 5,
    featured: false
  },
  {
    id: 'inventory-management',
    title: 'Smart Inventory Management',
    client: 'WareHouse Pro',
    description: 'IoT-enabled inventory management system with real-time tracking and automated reordering.',
    challenge: 'Manual inventory tracking led to stockouts, overstocking, and significant operational inefficiencies across multiple warehouse locations.',
    solution: 'Developed an IoT-integrated system with RFID tracking, automated alerts, predictive analytics, and multi-location management.',
    results: [
      '40% reduction in inventory costs',
      '99% inventory accuracy',
      '70% decrease in stockout incidents',
      'Automated 80% of reordering processes'
    ],
    technologies: ['React', 'Python', 'FastAPI', 'PostgreSQL', 'IoT Sensors', 'RFID', 'Machine Learning'],
    images: ['/images/projects/inventory-1.jpg', '/images/projects/inventory-2.jpg'],
    duration: '7 months',
    teamSize: 4,
    featured: false
  }
];