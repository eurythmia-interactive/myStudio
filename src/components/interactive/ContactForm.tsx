import React, { useState } from 'react';

interface ContactFormProps {
  nameLabel?: string;
  namePlaceholder?: string;
  emailLabel?: string;
  emailPlaceholder?: string;
  messageLabel?: string;
  messagePlaceholder?: string;
  projectTypeLabel?: string;
  projectTypePlaceholder?: string;
  projectTypeOptions?: { value: string; label: string }[];
  timelineLabel?: string;
  timelinePlaceholder?: string;
  timelineOptions?: { value: string; label: string }[];
  budgetLabel?: string;
  budgetPlaceholder?: string;
  budgetOptions?: { value: string; label: string }[];
  privacyLabel?: string;
  privacyLink?: string;
  submitLabel?: string;
  toEmail?: string;
}

export default function ContactForm({
  nameLabel = 'Name',
  namePlaceholder = 'Your name',
  emailLabel = 'Email',
  emailPlaceholder = 'you@company.com',
  messageLabel = 'Message',
  messagePlaceholder = 'Tell us about your project...',
  projectTypeLabel = 'Project type',
  projectTypePlaceholder = 'Select an option',
  projectTypeOptions = [],
  timelineLabel = 'Timeline',
  timelinePlaceholder = 'When do you need to start?',
  timelineOptions = [],
  budgetLabel = 'Estimated budget',
  budgetPlaceholder = 'Select a range',
  budgetOptions = [],
  privacyLabel = 'I accept the privacy policy',
  privacyLink = '/privacy',
  submitLabel = 'Send message',
  toEmail = 'hello@studio.com',
}: ContactFormProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [projectType, setProjectType] = useState('');
  const [timeline, setTimeline] = useState('');
  const [budget, setBudget] = useState('');
  const [privacyAccepted, setPrivacyAccepted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const subject = `Project inquiry from ${name}`;
    const body = `Name: ${name}\nEmail: ${email}\n\nProject Type: ${projectType}\nTimeline: ${timeline}\nBudget: ${budget}\n\nMessage:\n${message}`;
    const mailto = `mailto:${toEmail}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    
    window.location.href = mailto;
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="space-y-2">
        <label htmlFor="name" className="block font-mono text-label uppercase text-text-muted">
          {nameLabel} <span className="text-accent-ink ml-1">*</span>
        </label>
        <input
          id="name"
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder={namePlaceholder}
          required
          className="w-full bg-transparent font-sans text-ui-base text-text py-3 border-b border-border transition-colors duration-fast ease-museum placeholder:text-text-muted/50 focus:outline-none focus:border-accent-ink"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="email" className="block font-mono text-label uppercase text-text-muted">
          {emailLabel} <span className="text-accent-ink ml-1">*</span>
        </label>
        <input
          id="email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={emailPlaceholder}
          required
          className="w-full bg-transparent font-sans text-ui-base text-text py-3 border-b border-border transition-colors duration-fast ease-museum placeholder:text-text-muted/50 focus:outline-none focus:border-accent-ink"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="projectType" className="block font-mono text-label uppercase text-text-muted">
          {projectTypeLabel}
        </label>
        <select
          id="projectType"
          value={projectType}
          onChange={(e) => setProjectType(e.target.value)}
          className="w-full bg-transparent font-sans text-ui-base text-text py-3 border-b border-border transition-colors duration-fast ease-museum focus:outline-none focus:border-accent-ink cursor-pointer"
        >
          <option value="" disabled>{projectTypePlaceholder}</option>
          {projectTypeOptions.map((option) => (
            <option key={option.value} value={option.value} className="bg-bg text-text">
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-2">
          <label htmlFor="timeline" className="block font-mono text-label uppercase text-text-muted">
            {timelineLabel}
          </label>
          <select
            id="timeline"
            value={timeline}
            onChange={(e) => setTimeline(e.target.value)}
            className="w-full bg-transparent font-sans text-ui-base text-text py-3 border-b border-border transition-colors duration-fast ease-museum focus:outline-none focus:border-accent-ink cursor-pointer"
          >
            <option value="" disabled>{timelinePlaceholder}</option>
            {timelineOptions.map((option) => (
              <option key={option.value} value={option.value} className="bg-bg text-text">
                {option.label}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="budget" className="block font-mono text-label uppercase text-text-muted">
            {budgetLabel}
          </label>
          <select
            id="budget"
            value={budget}
            onChange={(e) => setBudget(e.target.value)}
            className="w-full bg-transparent font-sans text-ui-base text-text py-3 border-b border-border transition-colors duration-fast ease-museum focus:outline-none focus:border-accent-ink cursor-pointer"
          >
            <option value="" disabled>{budgetPlaceholder}</option>
            {budgetOptions.map((option) => (
              <option key={option.value} value={option.value} className="bg-bg text-text">
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="message" className="block font-mono text-label uppercase text-text-muted">
          {messageLabel} <span className="text-accent-ink ml-1">*</span>
        </label>
        <textarea
          id="message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={messagePlaceholder}
          required
          rows={6}
          className="w-full bg-transparent font-sans text-ui-base text-text py-3 border-b border-border transition-colors duration-fast ease-museum placeholder:text-text-muted/50 focus:outline-none focus:border-accent-ink resize-none"
        />
      </div>

      <div className="flex items-start space-x-3">
        <input
          id="privacy"
          type="checkbox"
          checked={privacyAccepted}
          onChange={(e) => setPrivacyAccepted(e.target.checked)}
          required
          className="mt-1 w-4 h-4 bg-transparent border border-border text-accent-ink focus:ring-accent-ink focus:ring-2 cursor-pointer"
        />
        <label htmlFor="privacy" className="font-sans text-ui-sm text-text-muted cursor-pointer">
          {privacyLabel}{' '}
          <a href={privacyLink} className="text-accent-ink hover:text-accent transition-colors underline">
            ↗
          </a>
        </label>
      </div>

      <div className="pt-4">
        <button
          type="submit"
          className="inline-flex items-center gap-3 font-mono text-ui-sm uppercase tracking-wider px-8 py-4 bg-accent-ink text-bg hover:bg-accent transition-colors duration-fast ease-museum"
        >
          {submitLabel}
        </button>
      </div>
    </form>
  );
}
