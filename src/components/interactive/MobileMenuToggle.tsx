import { useState } from 'react';

interface MobileMenuToggleProps {
  homeLabel?: string;
  workLabel?: string;
  servicesLabel?: string;
  aboutLabel?: string;
  contactLabel?: string;
}

export default function MobileMenuToggle({
  homeLabel = 'Studio',
  workLabel = 'Work',
  servicesLabel = 'Services',
  aboutLabel = 'About',
  contactLabel = 'Contact',
}: MobileMenuToggleProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="relative w-10 h-10 flex items-center justify-center"
        aria-label="Toggle menu"
        aria-expanded={isOpen}
      >
        <div className="relative w-6 h-5">
          <span
            className={`absolute left-0 h-px w-6 bg-current transition-all duration-300 ${
              isOpen ? 'top-2.5 rotate-45' : 'top-0'
            }`}
          />
          <span
            className={`absolute left-0 top-2.5 h-px w-6 bg-current transition-opacity duration-300 ${
              isOpen ? 'opacity-0' : 'opacity-100'
            }`}
          />
          <span
            className={`absolute left-0 h-px w-6 bg-current transition-all duration-300 ${
              isOpen ? 'top-2.5 -rotate-45' : 'top-5'
            }`}
          />
        </div>
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 bg-bg flex flex-col items-center justify-center space-y-8 lg:hidden">
          <nav className="flex flex-col items-center space-y-6">
            <a
              href="/"
              onClick={() => setIsOpen(false)}
              className="font-display text-display-lg text-text hover:text-accent-ink transition-colors"
            >
              {homeLabel}
            </a>
            <a
              href="/work"
              onClick={() => setIsOpen(false)}
              className="font-display text-display-lg text-text hover:text-accent-ink transition-colors"
            >
              {workLabel}
            </a>
            <a
              href="/services"
              onClick={() => setIsOpen(false)}
              className="font-display text-display-lg text-text hover:text-accent-ink transition-colors"
            >
              {servicesLabel}
            </a>
            <a
              href="/about"
              onClick={() => setIsOpen(false)}
              className="font-display text-display-lg text-text hover:text-accent-ink transition-colors"
            >
              {aboutLabel}
            </a>
            <a
              href="/contact"
              onClick={() => setIsOpen(false)}
              className="font-display text-display-lg text-text hover:text-accent-ink transition-colors"
            >
              {contactLabel}
            </a>
          </nav>
        </div>
      )}
    </>
  );
}
