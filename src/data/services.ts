import { Service } from '../types';

export const services: Service[] = [
  {
    id: 'custom-development',
    title: 'Custom Software Development',
    shortDescription: 'Build tailored software solutions to match your unique business needs.',
    fullDescription: 'We create custom software applications from scratch, designed specifically for your business requirements. Our development process includes thorough planning, agile development, and comprehensive testing to ensure your solution is robust, scalable, and maintainable.',
    icon: 'Code',
    features: [
      'Full-stack web applications',
      'Mobile app development',
      'API development and integration',
      'Database design and optimization',
      'Legacy system modernization',
      'Third-party integrations'
    ],
    technologies: [
      'React', 'TypeScript', 'Node.js', 'Python', 'PostgreSQL', 'MongoDB', 'AWS', 'Docker'
    ],
    pricing: {
      startingPrice: 5000,
      priceType: 'project'
    }
  },
  {
    id: 'cloud-solutions',
    title: 'Cloud Solutions & DevOps',
    shortDescription: 'Scale efficiently with modern cloud infrastructure and DevOps practices.',
    fullDescription: 'Transform your infrastructure with cloud-native solutions that provide scalability, reliability, and cost-effectiveness. We help you migrate to the cloud, implement DevOps practices, and maintain robust CI/CD pipelines.',
    icon: 'Cloud',
    features: [
      'Cloud migration and architecture',
      'DevOps implementation',
      'CI/CD pipeline setup',
      'Infrastructure as Code',
      'Monitoring and logging',
      'Security and compliance'
    ],
    technologies: [
      'AWS', 'Azure', 'Google Cloud', 'Docker', 'Kubernetes', 'Terraform', 'Jenkins', 'GitLab CI'
    ],
    pricing: {
      startingPrice: 3000,
      priceType: 'project'
    }
  },
  {
    id: 'ai-automation',
    title: 'AI & Process Automation',
    shortDescription: 'Leverage AI to optimize processes and gain competitive advantage.',
    fullDescription: 'Implement intelligent automation solutions that streamline your business processes, reduce manual work, and provide valuable insights through machine learning and AI technologies.',
    icon: 'Brain',
    features: [
      'Process automation',
      'Machine learning models',
      'Natural language processing',
      'Computer vision solutions',
      'Chatbots and virtual assistants',
      'Predictive analytics'
    ],
    technologies: [
      'Python', 'TensorFlow', 'PyTorch', 'OpenAI API', 'Langchain', 'Pandas', 'Scikit-learn', 'FastAPI'
    ],
    pricing: {
      startingPrice: 7500,
      priceType: 'project'
    }
  },
  {
    id: 'web-development',
    title: 'Modern Web Development',
    shortDescription: 'Create fast, responsive, and user-friendly web applications.',
    fullDescription: 'Build modern web applications with cutting-edge technologies that provide excellent user experience, optimal performance, and seamless functionality across all devices.',
    icon: 'Globe',
    features: [
      'Responsive web design',
      'Progressive web apps (PWA)',
      'E-commerce platforms',
      'Content management systems',
      'SEO optimization',
      'Performance optimization'
    ],
    technologies: [
      'React', 'Next.js', 'Vue.js', 'Tailwind CSS', 'TypeScript', 'GraphQL', 'Strapi', 'Shopify'
    ],
    pricing: {
      startingPrice: 2500,
      priceType: 'project'
    }
  },
  {
    id: 'mobile-development',
    title: 'Mobile App Development',
    shortDescription: 'Native and cross-platform mobile applications for iOS and Android.',
    fullDescription: 'Develop high-performance mobile applications that provide native user experience while maximizing code reuse and development efficiency through modern cross-platform frameworks.',
    icon: 'Smartphone',
    features: [
      'Cross-platform development',
      'Native iOS and Android apps',
      'App store optimization',
      'Push notifications',
      'Offline functionality',
      'App maintenance and updates'
    ],
    technologies: [
      'React Native', 'Flutter', 'Swift', 'Kotlin', 'Firebase', 'Redux', 'SQLite', 'REST APIs'
    ],
    pricing: {
      startingPrice: 8000,
      priceType: 'project'
    }
  },
  {
    id: 'consulting',
    title: 'Technology Consulting',
    shortDescription: 'Strategic technology guidance to accelerate your digital transformation.',
    fullDescription: 'Get expert advice on technology strategy, architecture decisions, and digital transformation initiatives. We help you make informed decisions that align with your business goals.',
    icon: 'Users',
    features: [
      'Technology strategy planning',
      'Architecture review and design',
      'Code audits and reviews',
      'Team training and mentoring',
      'Digital transformation roadmap',
      'Vendor selection and evaluation'
    ],
    technologies: [
      'Various based on client needs'
    ],
    pricing: {
      startingPrice: 150,
      priceType: 'hourly'
    }
  }
];