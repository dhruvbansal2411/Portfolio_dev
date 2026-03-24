import { useEffect, useRef, useState } from 'react';
import { Code2, BookOpen, Users, TrendingUp } from 'lucide-react';

interface Achievement {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: number;
  suffix?: string;
  description: string;
  delay: number;
}

const achievements: Achievement[] = [
  {
    icon: Code2,
    label: 'DSA Problems',
    value: 250,
    suffix: '+',
    description: 'Data Structures & Algorithms',
    delay: 0,
  },
  {
    icon: BookOpen,
    label: 'Projects Built',
    value: 10,
    suffix: '+',
    description: 'Full-stack applications',
    delay: 100,
  },
  {
    icon: Users,
    label: 'Users Reached',
    value: 100,
    suffix: '+',
    description: 'Active users across projects',
    delay: 200,
  },
  {
    icon: TrendingUp,
    label: 'Accuracy Achieved',
    value: 87,
    suffix: '%',
    description: 'AI/ML model performance',
    delay: 300,
  },
];

interface CounterProps {
  target: number;
  isVisible: boolean;
}

const AnimatedCounter = ({ target, isVisible }: CounterProps) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;

    let animationFrameId: number;
    let currentCount = 0;
    const duration = 2000; // 2 seconds
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Easing function (ease-out-cubic)
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      currentCount = Math.floor(target * easeProgress);
      setCount(currentCount);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(animate);
      }
    };

    animationFrameId = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrameId);
  }, [target, isVisible]);

  return <span>{count}</span>;
};

const AchievementsSection = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="achievements"
      className="py-20 bg-gradient-to-b from-primary/5 via-background to-background relative overflow-hidden"
    >
      {/* Decorative elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-20 -z-10" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-20 -z-10" />

      <div className="container mx-auto px-4 z-10">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Achievements & Impact</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Quantified results demonstrating expertise and execution capability
          </p>
        </div>

        {/* Achievement Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
          {achievements.map((achievement, index) => {
            const Icon = achievement.icon;
            return (
              <div
                key={achievement.label}
                className="bg-card border border-primary/20 rounded-xl p-6 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.1)] transition-all duration-300 animate-fade-up"
                style={{ animationDelay: `${achievement.delay}ms` }}
              >
                {/* Icon */}
                <div className="mb-4 inline-flex p-3 rounded-lg bg-primary/10">
                  <Icon className="w-6 h-6 text-primary" />
                </div>

                {/* Counter */}
                <div className="mb-2 flex items-baseline gap-1">
                  <div className="text-4xl md:text-5xl font-bold text-gradient">
                    {isVisible ? <AnimatedCounter target={achievement.value} isVisible={isVisible} /> : '0'}
                  </div>
                  {achievement.suffix && <span className="text-2xl font-bold text-primary">{achievement.suffix}</span>}
                </div>

                {/* Label */}
                <h3 className="text-lg font-semibold mb-1">{achievement.label}</h3>

                {/* Description */}
                <p className="text-sm text-muted-foreground">{achievement.description}</p>
              </div>
            );
          })}
        </div>

        {/* CTA Footer */}
        <div className="text-center mt-16 animate-fade-in" style={{ animationDelay: '400ms' }}>
          <p className="text-muted-foreground mb-4">
            Ready to collaborate and create more impact? Let's talk about your next project.
          </p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-primary/80 text-primary-foreground font-semibold hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all"
          >
            Start a Project
          </a>
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
