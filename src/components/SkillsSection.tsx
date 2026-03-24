import { Code2, Server, Zap, Wrench, Database, Brain } from 'lucide-react';

const skillCategories = [
  {
    title: 'Frontend',
    icon: Code2,
    skills: [
      { name: 'React', proficiency: 95 },
      { name: 'TypeScript', proficiency: 90 },
      { name: 'Tailwind CSS', proficiency: 92 },
      { name: 'JavaScript', proficiency: 95 },
      { name: 'HTML5', proficiency: 95 },
      { name: 'CSS3', proficiency: 93 },
    ],
  },
  {
    title: 'Backend',
    icon: Server,
    skills: [
      { name: 'Node.js', proficiency: 90 },
      { name: 'Express', proficiency: 88 },
      { name: 'Python', proficiency: 85 },
      { name: 'Flask', proficiency: 82 },
      { name: 'REST APIs', proficiency: 90 },
      { name: 'Socket.IO', proficiency: 85 },
    ],
  },
  {
    title: 'Databases & Data',
    icon: Database,
    skills: [
      { name: 'MongoDB', proficiency: 90 },
      { name: 'MySQL', proficiency: 85 },
      { name: 'PostgreSQL', proficiency: 80 },
      { name: 'Data Structures', proficiency: 88 },
      { name: 'Algorithms', proficiency: 85 },
    ],
  },
  {
    title: 'AI/ML & DevOps',
    icon: Brain,
    skills: [
      { name: 'Machine Learning', proficiency: 80 },
      { name: 'NLP', proficiency: 78 },
      { name: 'Docker', proficiency: 85 },
      { name: 'Kubernetes', proficiency: 75 },
      { name: 'AWS', proficiency: 80 },
    ],
  },
  {
    title: 'Tools & Platforms',
    icon: Wrench,
    skills: [
      { name: 'Git', proficiency: 95 },
      { name: 'GitHub', proficiency: 95 },
      { name: 'VS Code', proficiency: 95 },
      { name: 'Postman', proficiency: 90 },
      { name: 'Figma', proficiency: 82 },
    ],
  },
  {
    title: 'Core Competencies',
    icon: Zap,
    skills: [
      { name: 'System Design', proficiency: 85 },
      { name: 'OOP', proficiency: 90 },
      { name: 'Agile', proficiency: 88 },
      { name: 'Problem Solving', proficiency: 92 },
      { name: 'API Design', proficiency: 88 },
    ],
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="section-padding">
      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 reveal">
          <p className="text-primary font-medium tracking-wide uppercase text-sm mb-2">Skills</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Technical <span className="text-gradient">Arsenal</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Technologies and tools I use to bring ideas to life.
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={category.title}
              className="p-6 rounded-xl bg-card border border-border card-glow group reveal"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-border">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                  <category.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="font-display font-semibold text-lg text-foreground">
                  {category.title}
                </h3>
              </div>

              {/* Skills List */}
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className="group/skill"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-foreground group-hover/skill:text-primary transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-xs font-semibold text-primary">
                        {skill.proficiency}%
                      </span>
                    </div>
                    {/* Proficiency Bar */}
                    <div className="w-full h-2 bg-secondary rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-primary to-primary/70 rounded-full transition-all duration-500 ease-out group-hover/skill:from-primary group-hover/skill:to-primary"
                        style={{ width: `${skill.proficiency}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { value: '250+', label: 'DSA Problems' },
            { value: '10+', label: 'Projects Built' },
            { value: '2+', label: 'Internships' },
            { value: '3+', label: 'Certifications' },
          ].map((stat) => (
            <div
              key={stat.label}
              className="text-center p-6 rounded-xl glass border border-primary/15 hover:border-primary/40 transition-all duration-300 hover:shadow-[0_0_20px_hsl(195_85%_50%/0.1)] reveal"
            >
              <p className="font-display text-3xl md:text-4xl font-bold text-gradient mb-2">
                {stat.value}
              </p>
              <p className="text-sm text-muted-foreground">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
