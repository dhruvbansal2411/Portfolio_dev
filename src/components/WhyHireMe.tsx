import { Brain, Zap, Users, Trophy } from 'lucide-react';

const whyHireMe = [
  {
    icon: Brain,
    title: 'Problem Solver',
    description: '250+ DSA problems solved with strong algorithmic thinking and optimization skills.',
    metrics: '250+ Problems',
    highlight: 'Data Structures & Algorithms Expert',
  },
  {
    icon: Zap,
    title: 'Real-Time Systems',
    description: 'Built production-ready real-time applications using Socket.IO with 100+ concurrent users.',
    metrics: '100+ Users',
    highlight: 'Real-Time Chat & Live Apps',
  },
  {
    icon: Brain,
    title: 'AI/ML Experience',
    description: '87% accuracy in NLP-based candidate matching. Deployed scalable ML models using Flask & Kubernetes.',
    metrics: '87% Accuracy',
    highlight: 'NLP & Machine Learning',
  },
  {
    icon: Users,
    title: 'Team Leadership',
    description: 'Led team of 4 as project lead in Smart India Hackathon. Strong collaboration and execution skills.',
    metrics: 'Team Lead',
    highlight: 'Leadership & Execution',
  },
];

const WhyHireMe = () => {
  return (
    <section id="why-hire" className="section-padding bg-gradient-to-br from-background via-primary/5 to-background">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <p className="text-primary font-medium tracking-wide uppercase text-sm mb-2">Why Hire Me</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            What I Bring <span className="text-gradient">to the Table</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Proven expertise in building scalable systems, solving complex problems, and leading teams.
          </p>
        </div>

        {/* Why Hire Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {whyHireMe.map((item, index) => (
            <div
              key={item.title}
              className="group relative overflow-hidden rounded-2xl bg-card border border-border hover:border-primary/50 hover:shadow-2xl transition-all duration-300 p-6 animate-fade-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Background Gradient Glow */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              {/* Content */}
              <div className="relative z-10">
                {/* Icon */}
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 group-hover:scale-110 transition-all duration-300">
                  <item.icon className="w-7 h-7 text-primary" />
                </div>

                {/* Title */}
                <h3 className="font-display font-bold text-lg text-foreground mb-2 group-hover:text-primary transition-colors">
                  {item.title}
                </h3>

                {/* Highlight Badge */}
                <div className="inline-block mb-3 px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold">
                  {item.highlight}
                </div>

                {/* Description */}
                <p className="text-sm text-muted-foreground mb-4 leading-relaxed">
                  {item.description}
                </p>

                {/* Metric */}
                <div className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-secondary/50 border border-primary/20">
                  <Trophy className="w-4 h-4 text-primary flex-shrink-0" />
                  <span className="text-xs font-semibold text-foreground">{item.metrics}</span>
                </div>
              </div>

              {/* Border Glow Effect */}
              <div className="absolute inset-0 rounded-2xl border border-primary/0 group-hover:border-primary/30 transition-colors duration-300 pointer-events-none" />
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="text-muted-foreground mb-6">
            Ready to collaborate on impactful projects?
          </p>
          <button
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-3 rounded-lg bg-primary text-primary-foreground font-semibold hover:bg-primary/90 transition-colors duration-300"
          >
            Get in Touch
          </button>
        </div>
      </div>
    </section>
  );
};

export default WhyHireMe;
