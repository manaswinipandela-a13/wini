import React from 'react';

const Footer = () => {
  const links = [
    { label: 'Privacy Policy', href: '#' },
    { label: 'Terms of Use', href: '#' },
    { label: 'Medical Disclaimer', href: '#' },
    { label: 'Contact', href: '#' },
    { label: 'Careers', href: '#' }
  ];

  return (
    <footer className="bg-card border-t border-border/50 py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          {/* Left Side - Logo and Tagline */}
          <div className="space-y-2">
            <h2 className="text-2xl font-bold text-primary">Wini</h2>
            <p className="text-sm text-muted-foreground max-w-xs">
              Structured menstrual health platform.
            </p>
          </div>

          {/* Right Side - Links */}
          <nav className="flex flex-wrap gap-6">
            {links.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="text-sm text-foreground/70 hover:text-primary transition-colors duration-200 hover:underline underline-offset-4"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-border/30">
          <p className="text-xs text-muted-foreground text-center">
            © {new Date().getFullYear()} Wini. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;