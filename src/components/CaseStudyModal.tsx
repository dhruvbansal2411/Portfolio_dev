import { X, ExternalLink, Github, CheckCircle, AlertTriangle, Target, Lightbulb, BarChart2 } from 'lucide-react';
import { Button } from '@/components/ui/button';

export interface CaseStudy {
  title: string;
  icon: React.ElementType;
  problem: string;
  approach: string[];
  tech: string[];
  challenges: { challenge: string; solution: string }[];
  results: string[];
  links: { github: string; live: string };
}

interface CaseStudyModalProps {
  study: CaseStudy | null;
  onClose: () => void;
}

const CaseStudyModal = ({ study, onClose }: CaseStudyModalProps) => {
  if (!study) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-card border border-border shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between p-6 bg-card border-b border-border">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <study.icon className="w-5 h-5 text-primary" />
            </div>
            <h2 className="font-display text-lg font-bold text-foreground leading-tight">{study.title}</h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-lg flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary transition-all"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-8">
          {/* Problem Statement */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Target className="w-5 h-5 text-primary" />
              <h3 className="font-display font-bold text-foreground">Problem Statement</h3>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed pl-7">{study.problem}</p>
          </div>

          {/* Approach */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Lightbulb className="w-5 h-5 text-primary" />
              <h3 className="font-display font-bold text-foreground">Approach</h3>
            </div>
            <ul className="space-y-2 pl-7">
              {study.approach.map((step, i) => (
                <li key={i} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="mt-0.5 w-5 h-5 rounded-full bg-primary/10 text-primary text-xs flex items-center justify-center flex-shrink-0 font-bold">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ul>
          </div>

          {/* Tech Stack */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <CheckCircle className="w-5 h-5 text-primary" />
              <h3 className="font-display font-bold text-foreground">Tech Stack</h3>
            </div>
            <div className="flex flex-wrap gap-2 pl-7">
              {study.tech.map((t) => (
                <span key={t} className="skill-chip text-xs">{t}</span>
              ))}
            </div>
          </div>

          {/* Challenges & Solutions */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <AlertTriangle className="w-5 h-5 text-primary" />
              <h3 className="font-display font-bold text-foreground">Challenges & Solutions</h3>
            </div>
            <div className="space-y-3 pl-7">
              {study.challenges.map((item, i) => (
                <div key={i} className="rounded-xl border border-border bg-secondary/30 p-4">
                  <p className="text-sm font-semibold text-foreground mb-1">⚠️ {item.challenge}</p>
                  <p className="text-sm text-muted-foreground">✅ {item.solution}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Results */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <BarChart2 className="w-5 h-5 text-primary" />
              <h3 className="font-display font-bold text-foreground">Results & Metrics</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pl-7">
              {study.results.map((result, i) => (
                <div key={i} className="flex items-center gap-2 p-3 rounded-lg bg-primary/5 border border-primary/20">
                  <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                  <span className="text-sm text-foreground font-medium">{result}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2 border-t border-border">
            <Button variant="outline" size="sm" asChild>
              <a href={study.links.github} target="_blank" rel="noopener noreferrer">
                <Github className="w-4 h-4" />
                View Code
              </a>
            </Button>
            {study.links.live !== '#' && (
              <Button variant="hero" size="sm" asChild>
                <a href={study.links.live} target="_blank" rel="noopener noreferrer">
                  <ExternalLink className="w-4 h-4" />
                  Live Demo
                </a>
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseStudyModal;
