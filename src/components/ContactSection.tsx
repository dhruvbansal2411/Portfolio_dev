import { useState } from 'react';
import { Github, Linkedin, Mail, Send, Download, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const EMAIL = 'dhruvbansal2411@gmail.com';
const RESUME_LINK = 'https://drive.google.com/file/d/1rCpZB6M4mrzCnN_mVhtRX50nmZy7W4N2/view?usp=sharing';

const socialLinks = [
  { icon: Github,   label: 'GitHub',   href: 'https://github.com/dhruvbansal2411' },
  { icon: Linkedin, label: 'LinkedIn', href: 'https://www.linkedin.com/in/dhruv-bansal-9045b7262/' },
  { icon: Mail,     label: 'Email',    href: `mailto:${EMAIL}` },
];

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise((r) => setTimeout(r, 1000));
    toast({ title: 'Message sent!', description: "Thanks for reaching out. I'll get back to you soon." });
    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(EMAIL);
    setEmailCopied(true);
    toast({ title: 'Copied!', description: 'Email copied to clipboard.' });
    setTimeout(() => setEmailCopied(false), 2000);
  };

  return (
    <section id="contact" className="section-padding relative overflow-hidden">
      {/* Ambient orbs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/8 rounded-full blur-3xl -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl -z-10" />

      <div className="container-custom">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 reveal">
          <p className="text-primary font-medium tracking-wide uppercase text-sm mb-2">Contact</p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground">
            Let's Work <span className="text-gradient">Together</span>
          </h2>
          <p className="mt-4 text-muted-foreground">
            Have a project in mind? Let's collaborate and build something amazing.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Sidebar cards */}
          <div className="space-y-5 reveal-left">
            {/* Email card */}
            <div className="p-6 rounded-2xl bg-card border border-border card-glow">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Mail className="w-5 h-5 text-primary" />
                </div>
                <div className="min-w-0">
                  <p className="font-display font-semibold text-foreground mb-0.5">Email</p>
                  <p className="text-sm text-muted-foreground break-all">{EMAIL}</p>
                </div>
              </div>
              <button
                onClick={handleCopyEmail}
                className="w-full flex items-center justify-center gap-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg py-2 transition-colors text-sm font-medium"
              >
                {emailCopied ? <><Check className="w-4 h-4" />Copied!</> : <><Copy className="w-4 h-4" />Copy Email</>}
              </button>
            </div>

            {/* Resume card */}
            <div className="p-6 rounded-2xl bg-card border border-border card-glow">
              <div className="flex items-start gap-4 mb-4">
                <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center flex-shrink-0">
                  <Download className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-display font-semibold text-foreground mb-0.5">Resume</p>
                  <p className="text-sm text-muted-foreground">Download my CV</p>
                </div>
              </div>
              <Button variant="hero" size="sm" className="w-full" asChild>
                <a href={RESUME_LINK} target="_blank" rel="noopener noreferrer">
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
              </Button>
            </div>

            {/* Social links card */}
            <div className="p-6 rounded-2xl bg-card border border-border card-glow">
              <p className="font-display font-semibold text-foreground mb-4">Connect</p>
              <div className="space-y-3">
                {socialLinks.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    target={label === 'Email' ? undefined : '_blank'}
                    rel={label === 'Email' ? undefined : 'noopener noreferrer'}
                    className="flex items-center gap-3 p-3 rounded-xl bg-secondary/40 hover:bg-primary/10 hover:text-primary transition-all duration-300 group"
                  >
                    <Icon className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                    <span className="text-sm font-medium">{label}</span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-2 reveal-right">
            <form
              onSubmit={handleSubmit}
              className="p-8 rounded-2xl bg-card border border-border card-glow space-y-6"
            >
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">Your Name</label>
                <input
                  type="text" id="name" name="name"
                  value={formData.name} onChange={handleChange} required
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-secondary/30 text-foreground placeholder:text-muted-foreground hover:border-primary/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">Your Email</label>
                <input
                  type="email" id="email" name="email"
                  value={formData.email} onChange={handleChange} required
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-3 rounded-xl border border-border bg-secondary/30 text-foreground placeholder:text-muted-foreground hover:border-primary/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-foreground mb-2">Message</label>
                <textarea
                  id="message" name="message"
                  value={formData.message} onChange={handleChange} required
                  placeholder="Tell me about your project..."
                  rows={6}
                  className="w-full px-4 py-3 rounded-xl border border-border bg-secondary/30 text-foreground placeholder:text-muted-foreground hover:border-primary/40 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                />
              </div>
              <Button type="submit" variant="hero" size="lg" disabled={isSubmitting} className="w-full">
                <Send className="w-4 h-4" />
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
