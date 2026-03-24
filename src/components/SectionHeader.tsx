interface SectionHeaderProps {
  label: string;
  title: string;
  highlight?: string;
  description?: string;
  className?: string;
}

/**
 * Reusable section header used across all portfolio sections.
 * Renders: label (uppercase) → title with optional gradient highlight → optional description.
 */
const SectionHeader = ({ label, title, highlight, description, className = '' }: SectionHeaderProps) => (
  <div className={`text-center max-w-2xl mx-auto mb-16 reveal ${className}`}>
    <p className="text-primary font-medium tracking-wide uppercase text-sm mb-2">{label}</p>
    <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
      {title}{' '}
      {highlight && <span className="text-gradient">{highlight}</span>}
    </h2>
    {description && <p className="mt-4 text-muted-foreground">{description}</p>}
  </div>
);

export default SectionHeader;
