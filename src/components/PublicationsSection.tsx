import { BookOpen, Award, Users, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';

const publications = [
  {
    title: 'AI-Enhanced Campus Recruitment Portal for Direct Student-Recruiter Interaction and Smart Resume Enhancement',
    conference: 'IMPACT-2026 Conference',
    publisher: 'Published by IMPactin',
    date: 'March 2026',
    metrics: ['87% matching accuracy', '2500+ student users', '500+ recruiters supported'],
    achievements: [
      'Improved resume screening efficiency by 60% through NLP-based skill extraction',
      'Achieved 87% accuracy in candidate-recruiter matching using ML algorithms',
      'Supported 2500+ concurrent student users with scalable cloud infrastructure',
    ],
    tech: ['React', 'Node.js', 'Flask', 'MongoDB', 'Docker', 'Kubernetes', 'NLP', 'Machine Learning'],
    icon: BookOpen,
    links: {
      paper: '#',
      abstract: '#',
    },
  },
];

const PublicationsSection = () => {
  return (
    <section id="publications" className="section-padding">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-medium tracking-wide uppercase text-sm mb-2">Publications</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Research <span className="text-gradient">Work</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Academic publications and research contributions in AI and system design.
          </p>
        </div>

        {/* Publications Grid */}
        <div className="space-y-8 max-w-3xl mx-auto">
          {publications.map((pub, index) => (
            <div
              key={pub.title}
              className="group relative overflow-hidden rounded-2xl bg-card border border-border hover-lift animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Published Badge */}
              <div className="absolute top-4 right-4 px-3 py-1 rounded-full bg-primary/20 text-primary text-xs font-medium z-10 flex items-center gap-1">
                <Award className="w-3 h-3" />
                Published
              </div>

              <div className="p-8">
                {/* Icon */}
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                  <pub.icon className="w-6 h-6 text-primary" />
                </div>

                {/* Title */}
                <h3 className="font-display text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                  {pub.title}
                </h3>

                {/* Conference & Publisher */}
                <div className="mb-4">
                  <p className="text-primary font-semibold text-sm">{pub.conference}</p>
                  <p className="text-muted-foreground text-xs">{pub.publisher} • {pub.date}</p>
                </div>

                {/* Metrics */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {pub.metrics?.map((metric) => (
                    <span key={metric} className="text-xs font-semibold px-2 py-1 rounded-lg bg-primary/10 text-primary border border-primary/20">
                      {metric}
                    </span>
                  ))}
                </div>

                {/* Key Achievements */}
                <div className="mb-6">
                  <h4 className="text-sm font-semibold text-foreground mb-3">Key Achievements</h4>
                  <ul className="space-y-2">
                    {pub.achievements.map((achievement, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                        {achievement}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {pub.tech.map((tech) => (
                    <span key={tech} className="skill-chip text-xs">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Links */}
                <div className="flex items-center gap-3">
                  <Button variant="outline" size="sm" asChild>
                    <a href={pub.links.paper} target="_blank" rel="noopener noreferrer">
                      <BookOpen className="w-4 h-4" />
                      Read Paper
                    </a>
                  </Button>
                  <Button variant="default" size="sm" asChild>
                    <a href={pub.links.abstract} target="_blank" rel="noopener noreferrer">
                      <TrendingUp className="w-4 h-4" />
                      Abstract
                    </a>
                  </Button>
                </div>
              </div>

              {/* Hover Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default PublicationsSection;
