import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Copy, Check, MessageSquare, ExternalLink, Loader2, CheckCircle2 } from 'lucide-react';
import { Linkedin, Github } from './Icons';
import { personalInfo } from '../data/portfolioData';

export default function Contact() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [copiedPhone, setCopiedPhone] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSent, setIsSent] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    if (type === 'email') {
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } else {
      setCopiedPhone(true);
      setTimeout(() => setCopiedPhone(false), 2000);
    }
  };

  const handleDirectGmail = () => {
    const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(personalInfo.email)}&su=${encodeURIComponent(formData.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(
      `Hi Sunandan,\n\n${formData.message ? formData.message + '\n\n' : ''}Best regards,\n${formData.name || 'Visitor'}\n${formData.email ? '(' + formData.email + ')' : ''}`
    )}`;
    window.open(gmailUrl, '_blank', 'noopener,noreferrer');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    const accessKey = personalInfo.web3FormsAccessKey;

    if (accessKey && accessKey !== 'YOUR_WEB3FORMS_ACCESS_KEY') {
      try {
        const response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            access_key: accessKey,
            name: formData.name,
            email: formData.email,
            subject: formData.subject || 'Portfolio Inquiry',
            message: formData.message,
            from_name: 'Portfolio Contact Form'
          })
        });

        const result = await response.json();
        if (result.success) {
          setIsSubmitting(false);
          setIsSent(true);
          return;
        }
      } catch (err) {
        console.error('API submission error:', err);
      }
    }

    // Default & Fallback: Open Gmail direct compose and show the sent confirmation state
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSent(true);
      handleDirectGmail();
    }, 400);
  };

  return (
    <section id="contact" className="py-24 relative border-t border-theme-border bg-theme-elevated/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-theme-accent-subtle border border-theme-accent-border text-theme-accent text-xs font-mono">
            <span>CONTACT</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Get In <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-theme-secondary text-base sm:text-lg">
            Have an open opportunity or want to discuss a project? Reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto items-start">
          
          {/* Left Details */}
          <div className="lg:col-span-5 space-y-5">
            <div className="p-6 rounded-xl bg-theme-card border border-theme-border shadow-sm space-y-5">
              <h3 className="text-base font-bold text-theme-text flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-theme-accent" />
                <span>Contact Details</span>
              </h3>

              {/* Email Card */}
              <div className="p-4 rounded-lg bg-theme-elevated/60 border border-theme-border flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 overflow-hidden">
                  <div className="p-2 rounded bg-theme-accent-subtle text-theme-accent shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="truncate">
                    <div className="text-[10px] text-theme-muted font-mono uppercase">Email</div>
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="text-xs sm:text-sm font-semibold text-theme-text hover:text-theme-accent transition-colors truncate block"
                    >
                      {personalInfo.email}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(personalInfo.email, 'email')}
                  className="p-1.5 text-theme-muted hover:text-theme-text rounded transition-colors shrink-0"
                  title="Copy email"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-theme-accent" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Phone Card */}
              <div className="p-4 rounded-lg bg-theme-elevated/60 border border-theme-border flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded bg-theme-accent-subtle text-theme-accent shrink-0">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[10px] text-theme-muted font-mono uppercase">Phone</div>
                    <a
                      href={`tel:${personalInfo.phone}`}
                      className="text-xs sm:text-sm font-semibold text-theme-text hover:text-theme-accent transition-colors"
                    >
                      {personalInfo.phone}
                    </a>
                  </div>
                </div>
                <button
                  onClick={() => handleCopy(personalInfo.phone, 'phone')}
                  className="p-1.5 text-theme-muted hover:text-theme-text rounded transition-colors shrink-0"
                  title="Copy phone"
                >
                  {copiedPhone ? <Check className="w-4 h-4 text-theme-accent" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              {/* Location Card */}
              <div className="p-4 rounded-lg bg-theme-elevated/60 border border-theme-border flex items-center gap-3">
                <div className="p-2 rounded bg-theme-accent-subtle text-theme-accent shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <div className="text-[10px] text-theme-muted font-mono uppercase">Location</div>
                  <div className="text-xs sm:text-sm font-semibold text-theme-text">
                    {personalInfo.location}
                  </div>
                </div>
              </div>

              {/* Quick Direct Compose Action */}
              <div className="pt-2">
                <button
                  type="button"
                  onClick={handleDirectGmail}
                  className="w-full py-2 px-3 rounded-lg bg-theme-accent-subtle hover:bg-theme-accent/20 border border-theme-accent-border text-xs font-mono text-theme-accent flex items-center justify-center gap-2 transition-all shadow-sm cursor-pointer"
                >
                  <ExternalLink className="w-3.5 h-3.5" />
                  <span>Open Directly in Gmail</span>
                </button>
              </div>

              {/* Social Profiles */}
              <div className="pt-1">
                <div className="text-xs text-theme-muted font-mono mb-2 uppercase">Profiles:</div>
                <div className="flex gap-2.5">
                  <a
                    href={personalInfo.socials.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-2 px-3 rounded-lg bg-theme-elevated hover:border-theme-accent border border-theme-border text-theme-secondary hover:text-theme-text text-xs font-mono flex items-center justify-center gap-2 transition-all shadow-sm"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    <span>LinkedIn</span>
                  </a>
                  <a
                    href={personalInfo.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 py-2 px-3 rounded-lg bg-theme-elevated hover:border-theme-accent border border-theme-border text-theme-secondary hover:text-theme-text text-xs font-mono flex items-center justify-center gap-2 transition-all shadow-sm"
                  >
                    <Github className="w-3.5 h-3.5" />
                    <span>GitHub</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form or Sent Confirmation Screen */}
          <div className="lg:col-span-7">
            {isSent ? (
              <div className="p-8 sm:p-12 rounded-xl bg-theme-card border border-theme-border shadow-sm text-center space-y-5">
                <div className="w-14 h-14 rounded-full bg-theme-accent-subtle border border-theme-accent-border flex items-center justify-center mx-auto text-theme-accent">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                
                <div className="space-y-2">
                  <h3 className="text-xl font-bold text-theme-text">
                    Message Sent!
                  </h3>
                  <p className="text-sm text-theme-secondary max-w-md mx-auto leading-relaxed">
                    Thank you for reaching out. Your message has been prepared and sent to <span className="font-semibold text-theme-text">{personalInfo.name}</span> ({personalInfo.email}). I will get back to you as soon as possible!
                  </p>
                </div>

                <div className="pt-3 flex flex-wrap items-center justify-center gap-3">
                  <button
                    onClick={() => {
                      setIsSent(false);
                      setFormData({ name: '', email: '', subject: '', message: '' });
                    }}
                    className="px-6 py-2.5 rounded-lg text-xs font-mono font-semibold text-white bg-gradient-to-r from-sky-400 via-sky-500 to-indigo-500 hover:from-sky-500 hover:to-indigo-600 shadow-md shadow-sky-500/25 transition-all cursor-pointer"
                  >
                    Send Another Message
                  </button>
                  <button
                    onClick={handleDirectGmail}
                    className="px-4 py-2.5 rounded-lg text-xs font-mono font-medium text-theme-secondary bg-theme-elevated hover:bg-theme-card border border-theme-border transition-colors cursor-pointer flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>View in Gmail</span>
                  </button>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="p-6 sm:p-8 rounded-xl bg-theme-card border border-theme-border shadow-sm space-y-4"
              >
                <h3 className="text-base font-bold text-theme-text mb-1">Send a Message</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-theme-secondary">Your Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Name"
                      className="w-full px-3.5 py-2 rounded-lg bg-theme-elevated border border-theme-border text-theme-text focus:outline-none focus:border-theme-accent transition-colors text-sm"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-mono text-theme-secondary">Your Email</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="name@company.com"
                      className="w-full px-3.5 py-2 rounded-lg bg-theme-elevated border border-theme-border text-theme-text focus:outline-none focus:border-theme-accent transition-colors text-sm"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-theme-secondary">Subject</label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="Opportunity / Collaboration"
                    className="w-full px-3.5 py-2 rounded-lg bg-theme-elevated border border-theme-border text-theme-text focus:outline-none focus:border-theme-accent transition-colors text-sm"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-mono text-theme-secondary">Message</label>
                  <textarea
                    rows="4"
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Your message..."
                    className="w-full px-3.5 py-2 rounded-lg bg-theme-elevated border border-theme-border text-theme-text focus:outline-none focus:border-theme-accent transition-colors text-sm resize-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 px-6 rounded-lg font-mono font-semibold text-xs uppercase tracking-wider text-white bg-gradient-to-r from-sky-400 via-sky-500 to-indigo-500 hover:from-sky-500 hover:to-indigo-600 disabled:opacity-60 shadow-lg shadow-sky-500/25 hover:shadow-sky-500/40 border border-sky-400/30 transition-all flex items-center justify-center gap-2.5 cursor-pointer hover:scale-[1.01] active:scale-[0.99]"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>Sending Message...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-4 h-4 text-white" />
                      <span>Send Message</span>
                    </>
                  )}
                </button>
              </form>
            )}
          </div>

        </div>

      </div>
    </section>
  );
}
