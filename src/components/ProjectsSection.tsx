import { useState } from 'react';
import { Building2, ExternalLink, Github, GraduationCap, Layers, MessageSquare, BookOpen, ShoppingCart, UtensilsCrossed, Filter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import CaseStudyModal, { CaseStudy } from './CaseStudyModal';

const projects: (CaseStudy & { featured: boolean; metrics: string[]; features: string[]; category: string })[] = [
  {
    title: 'ERP Hub - Enterprise Resource Planning System',
    icon: Building2,
    featured: true,
    category: 'MERN',
    metrics: ['100+ users', '87% report accuracy', '30% UI responsiveness gain'],
    features: [
      'Multi-module dashboard for inventory, sales, HR, and finance',
      'GST-ready billing and Indian Rupee localization',
      'JWT-based role authentication with admin controls',
    ],
    problem:
      'Small and mid-sized Indian businesses lacked an affordable, localized ERP solution that supports GST billing, Indian number formatting, and multi-department management in a single platform.',
    approach: [
      'Designed a modular MERN stack architecture separating each ERP domain (HR, Finance, Inventory, Sales) into independent React modules.',
      'Implemented JWT-based role authentication with admin, manager, and employee access levels.',
      'Built GST-ready billing engine with Indian Rupee formatting and aggregation pipelines for real-time analytics.',
      'Used TanStack Query for efficient server state management and Recharts for business intelligence dashboards.',
      'Deployed on Vercel (frontend) with MongoDB Atlas for scalable cloud database.',
    ],
    tech: ['MongoDB', 'Express.js', 'React 18', 'Node.js', 'TypeScript', 'JWT Auth', 'Tailwind CSS', 'shadcn/ui', 'Recharts', 'TanStack Query'],
    challenges: [
      {
        challenge: 'Complex role-based access control across multiple modules',
        solution: 'Implemented middleware-level JWT verification with role guards on both API routes and React protected routes.',
      },
      {
        challenge: 'Indian number formatting (e.g., ₹68,42,540) not natively supported',
        solution: 'Built a custom utility function using Intl.NumberFormat with "en-IN" locale for consistent formatting across all modules.',
      },
      {
        challenge: 'Real-time dashboard performance with large datasets',
        solution: 'Used MongoDB aggregation pipelines and indexed collections to reduce query time by 60%.',
      },
    ],
    results: ['100+ active business users', '87% report generation accuracy', '30% improvement in UI responsiveness', '60% faster database queries', 'GST-compliant billing system', 'Full Indian localization support'],
    links: { github: 'https://github.com/dhruvbansal2411', live: 'https://project-erp-iota.vercel.app/' },
  },
  {
    title: 'LearnHub India - Online Learning Platform',
    icon: GraduationCap,
    featured: true,
    category: 'MERN',
    metrics: ['250+ active learners', '4.7/5 user satisfaction', '90% course completion'],
    features: [
      'Adaptive course recommendations with progress tracking',
      'Responsive UI for desktop and mobile learners',
      'Course management, assessments, and analytics dashboard',
    ],
    problem:
      'Indian learners needed an affordable, localized e-learning platform with courses priced in Rupees, featuring Indian instructor profiles and a UI designed for low-bandwidth environments.',
    approach: [
      'Designed a card-based course discovery UI with custom color palette optimized for Indian learners.',
      'Built a student dashboard with progress indicators, enrolled courses, and learning statistics.',
      'Implemented course detail pages with lesson modules, instructor profiles, and pricing in INR.',
      'Ensured full mobile responsiveness with smooth animations and hover transitions.',
      'Focused on accessibility with high contrast ratios and semantic HTML.',
    ],
    tech: ['React.js', 'Tailwind CSS', 'Node.js', 'Express', 'MongoDB', 'JWT', 'Vite'],
    challenges: [
      {
        challenge: 'Designing for diverse screen sizes and low-bandwidth users',
        solution: 'Used lazy loading, image optimization, and Tailwind responsive utilities to ensure fast load times across devices.',
      },
      {
        challenge: 'Course progress tracking across sessions',
        solution: 'Persisted progress data in MongoDB with user-course relationship models and synced state on login.',
      },
    ],
    results: ['250+ active learners onboarded', '4.7/5 average user satisfaction', '90% course completion rate', 'Full INR pricing support', 'Mobile-first responsive design', 'Accessible UI with WCAG-compliant contrast'],
    links: { github: 'https://github.com/dhruvbansal2411', live: 'https://learnhub-green-eight.vercel.app/' },
  },
  {
    title: 'Agro Connect - Farmer Direct Marketplace',
    icon: ShoppingCart,
    featured: true,
    category: 'MERN',
    metrics: ['120+ farmers onboarded', '20% cost reduction', '1000+ weekly transactions'],
    features: [
      'Direct farm-to-customer ordering with real-time inventory',
      'Secure payment gateway and order tracking system',
      'Data insights dashboard for traceability and sustainability',
    ],
    problem:
      'Indian farmers were losing income due to middlemen in the supply chain. Consumers were paying inflated prices while farmers earned less. There was no direct digital marketplace connecting them.',
    approach: [
      'Led a team of 4 developers for Smart India Hackathon to build a MERN stack marketplace.',
      'Designed farmer profile system with inventory management and product listing capabilities.',
      'Integrated secure payment gateway with real-time order tracking using Socket.IO.',
      'Built consumer review system and data insights dashboard for supply chain traceability.',
      'Focused on sustainability-driven architecture with transparent agri-commerce workflows.',
    ],
    tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Socket.IO', 'Stripe', 'Tailwind CSS'],
    challenges: [
      {
        challenge: 'Real-time inventory sync between farmer listings and consumer orders',
        solution: 'Used Socket.IO for live inventory updates and MongoDB transactions to prevent overselling.',
      },
      {
        challenge: 'Building trust between farmers and consumers on a new platform',
        solution: 'Implemented verified farmer profiles, consumer reviews, and transparent order tracking to build credibility.',
      },
      {
        challenge: 'Team coordination across 4 developers in a hackathon setting',
        solution: 'Used Git branching strategy with feature branches, daily standups, and modular component architecture.',
      },
    ],
    results: ['120+ farmers successfully onboarded', '20% reduction in supply chain costs', '1000+ weekly transactions processed', 'Real-time order tracking implemented', 'Transparent traceability dashboard', 'Smart India Hackathon project'],
    links: { github: 'https://github.com/dhruvbansal2411', live: 'https://agro-connect-h2hb.vercel.app/' },
  },
  {
    title: 'Online Food Ordering Web App',
    icon: UtensilsCrossed,
    featured: true,
    category: 'PHP',
    metrics: ['500+ orders processed', '95% uptime', '10+ restaurant partners'],
    features: [
      'End-to-end ordering with cart, checkout, and order status',
      'Admin panel for menu management and analytics',
      'Mobile-friendly UI with secure sessions and validation',
    ],
    problem:
      'Local restaurants lacked an affordable digital ordering system. Customers had no way to browse menus, place orders, or track delivery status online without expensive third-party platforms.',
    approach: [
      'Built a PHP/MySQL full-stack web application with MVC-like structure.',
      'Designed customer-facing ordering module with cart, checkout, and order history.',
      'Created admin dashboard for menu management, order processing, and user management.',
      'Implemented secure session-based authentication with input validation.',
      'Deployed using XAMPP for local server environment with optimized SQL queries.',
    ],
    tech: ['PHP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript', 'XAMPP', 'phpMyAdmin'],
    challenges: [
      {
        challenge: 'Preventing SQL injection and securing admin authentication',
        solution: 'Used prepared statements for all database queries and implemented session-based auth with password hashing.',
      },
      {
        challenge: 'Managing real-time order status updates without WebSockets',
        solution: 'Implemented polling mechanism with AJAX to refresh order status every 30 seconds without full page reload.',
      },
    ],
    results: ['500+ orders successfully processed', '95% system availability', '10+ restaurant partners integrated', 'Secure admin authentication', 'Complete CRUD for menu management', 'Mobile-responsive ordering UI'],
    links: { github: 'https://github.com/dhruvbansal2411', live: 'https://food-order-website-pi-seven.vercel.app/' },
  },
  {
    title: 'AI-Enhanced Campus Recruitment Portal',
    icon: Layers,
    featured: true,
    category: 'AI',
    metrics: ['2500+ student users', '87% matching accuracy', '500+ recruiters'],
    features: [
      'Resume NLP parsing and skills extraction',
      'Machine-learning matching algorithm for recruiters',
      'Docker/Kubernetes deployed for scale and reliability',
    ],
    problem:
      'Campus placement processes were manual, slow, and inefficient. Recruiters spent hours screening resumes while students had no visibility into job matching. A scalable AI-driven solution was needed.',
    approach: [
      'Built a React frontend with Node.js backend and Flask microservice for AI/ML processing.',
      'Implemented NLP-based resume parser using Python to extract skills, experience, and education.',
      'Developed ML-driven candidate-job matching algorithm with 87% accuracy.',
      'Containerized the application using Docker and orchestrated with Kubernetes for scalability.',
      'Integrated real-time notifications for application status updates.',
    ],
    tech: ['React', 'Node.js', 'Flask', 'MongoDB', 'Python', 'NLP', 'Machine Learning', 'Docker', 'Kubernetes'],
    challenges: [
      {
        challenge: 'Integrating Python Flask ML service with Node.js backend',
        solution: 'Built a REST API bridge between Node.js and Flask microservice with async request handling and error boundaries.',
      },
      {
        challenge: 'Scaling the application to handle 2500+ concurrent users',
        solution: 'Used Docker containers with Kubernetes orchestration for horizontal scaling and load balancing.',
      },
      {
        challenge: 'Improving NLP resume parsing accuracy',
        solution: 'Fine-tuned the NLP model with domain-specific training data and implemented confidence scoring to filter low-quality matches.',
      },
    ],
    results: ['2500+ student users onboarded', '87% candidate-job matching accuracy', '500+ recruiters supported', 'Automated resume screening', 'Docker/Kubernetes deployment', 'Real-time application tracking'],
    links: { github: 'https://github.com/dhruvbansal2411', live: '#' },
  },
  {
    title: 'Real-Time Chat Application',
    icon: MessageSquare,
    featured: true,
    category: 'Frontend',
    metrics: ['100+ concurrent users', '50ms avg latency', '99% uptime'],
    features: [
      'Live presence indicator, typing status, and read receipts',
      'Message history with MongoDB persistence',
      'Responsive UI with emoji support and cross-device sync',
    ],
    problem:
      'Existing chat solutions were either too complex or lacked real-time features like typing indicators and presence detection. A lightweight, fast, and reliable chat app was needed for seamless communication.',
    approach: [
      'Built a React frontend with Socket.IO for bidirectional real-time communication.',
      'Implemented live presence indicators, typing status, and read receipts using Socket.IO events.',
      'Persisted message history in MongoDB with efficient indexing for fast retrieval.',
      'Designed responsive UI with emoji support and cross-device synchronization.',
      'Optimized WebSocket connections to maintain 50ms average message latency.',
    ],
    tech: ['React', 'Socket.IO', 'Node.js', 'Express', 'MongoDB', 'Tailwind CSS'],
    challenges: [
      {
        challenge: 'Managing WebSocket connections at scale with 100+ concurrent users',
        solution: 'Implemented connection pooling and room-based Socket.IO architecture to efficiently manage concurrent connections.',
      },
      {
        challenge: 'Ensuring message delivery order and preventing duplicates',
        solution: 'Used MongoDB ObjectId timestamps for message ordering and implemented client-side deduplication logic.',
      },
    ],
    results: ['100+ concurrent users supported', '50ms average message latency', '99% system uptime', 'Real-time typing indicators', 'Cross-device message sync', 'Persistent message history'],
    links: { github: 'https://github.com/dhruvbansal2411', live: 'https://realtime-chat-app-eight-lilac.vercel.app/' },
  },
];

const FILTERS = ['All', 'MERN', 'AI', 'Frontend', 'PHP'];

const ProjectsSection = () => {
  const [activeStudy, setActiveStudy] = useState<CaseStudy | null>(null);
  const [activeFilter, setActiveFilter] = useState('All');

  const filtered = activeFilter === 'All' ? projects : projects.filter((p) => p.category === activeFilter);

  return (
    <section id="projects" className="section-padding bg-card/30">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 reveal">
          <p className="text-primary font-medium tracking-wide uppercase text-sm mb-2">Projects</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Featured <span className="text-gradient">Work</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            A selection of projects that showcase my technical skills and problem-solving abilities.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mb-12 reveal">
          {FILTERS.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`filter-btn ${activeFilter === f ? 'active' : ''}`}
            >
              {f === 'All' && <Filter className="w-3.5 h-3.5 inline mr-1.5" />}
              {f}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {filtered.map((project, i) => (
            <div
              key={project.title}
              className="group relative overflow-hidden rounded-2xl bg-card border border-border card-glow reveal"
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              {project.featured && (
                <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium z-10 border border-primary/30">
                  Featured
                </div>
              )}

              <div className="p-8">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors border border-primary/10">
                  <project.icon className="w-7 h-7 text-primary" />
                </div>

                {/* Title */}
                <h3 className="font-display text-xl font-bold text-foreground mb-3 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>

                {/* Metrics */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.metrics.map((metric) => (
                    <span key={metric} className="text-xs font-semibold px-2 py-1 rounded-lg bg-primary/10 text-primary border border-primary/20">
                      {metric}
                    </span>
                  ))}
                </div>

                {/* Key Features */}
                <ul className="list-disc pl-5 mb-4 text-sm text-muted-foreground space-y-1">
                  {project.features.map((feature) => (
                    <li key={feature}>{feature}</li>
                  ))}
                </ul>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span key={tech} className="skill-chip text-xs">{tech}</span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex flex-wrap items-center gap-3">
                  <Button variant="outline" size="sm" asChild>
                    <a href={project.links.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                  </Button>
                  {project.links.live !== '#' && (
                    <Button variant="default" size="sm" asChild>
                      <a href={project.links.live} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="w-4 h-4" />
                        Live Demo
                      </a>
                    </Button>
                  )}
                  <Button variant="heroOutline" size="sm" onClick={() => setActiveStudy(project)}>
                    <BookOpen className="w-4 h-4" />
                    Case Study
                  </Button>
                </div>
              </div>

              {/* Hover Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </div>
          ))}
        </div>
      </div>

      <CaseStudyModal study={activeStudy} onClose={() => setActiveStudy(null)} />
    </section>
  );
};

export default ProjectsSection;
