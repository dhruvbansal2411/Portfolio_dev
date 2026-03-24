import { useState } from 'react';
import { Github, Linkedin, Mail, MapPin, Send, Download, Copy, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const EMAIL = 'dhruvbansal2411@gmail.com';
const RESUME_LINK = 'https://drive.google.com/file/d/1rCpZB6M4mrzCnN_mVhtRX50nmZy7W4N2/view?usp=sharing';

const socialLinks = [
  {
    icon: Github,
    label: 'GitHub',
    href: 'https://github.com/dhruvbansal2411',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    href: 'https://www.linkedin.com/in/dhruv-bansal-9045b7262/',
  },
  {
    icon: Mail,
    label: 'Email',
    href: `mailto:${EMAIL}`,
  },
];

const ContactSection = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1000));
    
    toast({
      title: 'Message sent!',
      description: 'Thanks for reaching out. I\'ll get back to you soon.',
    });
    
    setFormData({ name: '', email: '', message: '' });
    setIsSubmitting(false);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(EMAIL);
    setEmailCopied(true);
    toast({
      title: 'Copied!',
      description: 'Email copied to clipboard.',
    });
    setTimeout(() => setEmailCopied(false), 2000);
  };

  return (
    <section id="contact" className="min-h-screen bg-gradient-to-b from-background via-background to-primary/5 py-20 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-20 -z-10" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-20 -z-10" />

      <div className="container mx-auto px-4 z-10">
        {/* Header */}
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Let's Work Together</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Have a project in mind? Let's collaborate and build something amazing together.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-8 mb-16">
            {/* Quick Contact Cards */}
            <div className="lg:col-span-1 space-y-6">
              {/* Email Card */}
              <div className="bg-card border border-primary/20 rounded-xl p-6 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.1)] transition-all duration-300 animate-fade-up" style={{ animationDelay: '0ms' }}>
                <div className="flex items-start gap-4 mb-4">
                  <Mail className="w-6 h-6 text-primary mt-1" />
                  <div className="flex-1">
                    <h3 className="font-semibold mb-1">Email</h3>
                    <p className="text-sm text-muted-foreground break-all">{EMAIL}</p>
                  </div>
                </div>
                <button
                  onClick={handleCopyEmail}
                  className="w-full flex items-center justify-center gap-2 bg-primary/10 hover:bg-primary/20 text-primary rounded-lg py-2 transition-colors text-sm font-medium"
                >
                  {emailCopied ? (
                    <>
                      <Check className="w-4 h-4" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      Copy Email
                    </>
                  )}
                </button>
              </div>

              {/* Resume Card */}
              <div className="bg-card border border-primary/20 rounded-xl p-6 hover:border-primary/50 hover:shadow-[0_0_20px_rgba(59,130,246,0.1)] transition-all duration-300 animate-fade-up" style={{ animationDelay: '100ms' }}>
                <div className="flex items-start gap-4 mb-4">
                  <Download className="w-6 h-6 text-primary mt-1" />
                  <div>
                    <h3 className="font-semibold mb-1">Resume</h3>
                    <p className="text-sm text-muted-foreground">Download my CV</p>
                  </div>
                </div>
                <a
                  href={RESUME_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 bg-primary text-primary-foreground rounded-lg py-2 transition-all hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] text-sm font-medium"
                >
                  <Download className="w-4 h-4" />
                  Download Resume
                </a>
              </div>

              {/* Social Links */}
              <div className="bg-card border border-primary/20 rounded-xl p-6 animate-fade-up" style={{ animationDelay: '200ms' }}>
                <h3 className="font-semibold mb-4">Connect</h3>
                <div className="space-y-3">
                  {socialLinks.map((link) => {
                    const Icon = link.icon;
                    const isEmail = link.label === 'Email';
                    return (
                      <a
                        key={link.label}
                        href={link.href}
                        target={isEmail ? undefined : '_blank'}
                        rel={isEmail ? undefined : 'noopener noreferrer'}
                        className="flex items-center gap-3 p-3 rounded-lg bg-primary/5 hover:bg-primary/10 transition-colors group"
                      >
                        <Icon className="w-5 h-5 text-primary group-hover:scale-110 transition-transform" />
                        <span className="text-sm font-medium">{link.label}</span>
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2 animate-fade-up" style={{ animationDelay: '100ms' }}>
              <form
                onSubmit={handleSubmit}
                className="bg-card border border-primary/20 rounded-xl p-8 hover:border-primary/30 transition-all"
              >
                <div className="space-y-6">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium mb-2">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      placeholder="Enter your name"
                      className="w-full px-4 py-2 rounded-lg border border-input bg-background hover:border-primary/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-medium mb-2">
                      Your Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      required
                      placeholder="your.email@example.com"
                      className="w-full px-4 py-2 rounded-lg border border-input bg-background hover:border-primary/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all"
                    />
                  </div>

                  <div>
                    <label htmlFor="message" className="block text-sm font-medium mb-2">
                      Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      placeholder="Tell me about your project..."
                      rows={6}
                      className="w-full px-4 py-2 rounded-lg border border-input bg-background hover:border-primary/50 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none"
                    />
                  </div>

                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full gap-2 bg-primary hover:bg-primary/90 text-primary-foreground rounded-lg py-3 font-semibold transition-all hover:shadow-[0_0_20px_rgba(59,130,246,0.4)]"
                  >
                    <Send className="w-4 h-4" />
                    {isSubmitting ? 'Sending...' : 'Send Message'}
                  </Button>
                </div>
              </form>
            </div>
          </div>

          {/* CTA Footer */}
          <div className="text-center mt-16 animate-fade-in" style={{ animationDelay: '200ms' }}>
            <p className="text-muted-foreground mb-4">
              Prefer reaching out directly? I'm always open to opportunities and collaborations.
            </p>
            <a
              href={`mailto:${EMAIL}`}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-gradient-to-r from-primary to-primary/80 text-primary-foreground font-semibold hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] transition-all"
            >
              <Mail className="w-5 h-5" />
              Email Me Now
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
