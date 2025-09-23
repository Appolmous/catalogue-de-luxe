import { useState } from 'react';

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      const headerHeight = 90;
      const targetPosition = element.offsetTop - headerHeight;
      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
      });
    }
    setIsOpen(false);
  };

  return (
    <header className="fixed top-0 w-full bg-background/95 backdrop-blur-sm z-50 border-b border-border">
      <nav className="max-w-7xl mx-auto px-8 py-6 flex justify-between items-center">
        <button 
          onClick={() => scrollToSection('home')}
          className="pac-logo"
        >
          PAC
        </button>
        
        {/* Desktop Navigation */}
        <ul className="hidden md:flex gap-12">
          <li>
            <button 
              onClick={() => scrollToSection('catalog')}
              className="pac-nav-link"
            >
              Catalogus
            </button>
          </li>
          <li>
            <button 
              onClick={() => scrollToSection('about')}
              className="pac-nav-link"
            >
              Waarom PAC
            </button>
          </li>
          <li>
            <button 
              onClick={() => scrollToSection('contact')}
              className="pac-nav-link"
            >
              Contact
            </button>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-foreground"
          onClick={() => setIsOpen(!isOpen)}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Mobile Navigation */}
        {isOpen && (
          <div className="absolute top-full left-0 w-full bg-background border-b border-border md:hidden">
            <ul className="px-8 py-4 space-y-4">
              <li>
                <button 
                  onClick={() => scrollToSection('catalog')}
                  className="pac-nav-link block w-full text-left"
                >
                  Catalogus
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('about')}
                  className="pac-nav-link block w-full text-left"
                >
                  Waarom PAC
                </button>
              </li>
              <li>
                <button 
                  onClick={() => scrollToSection('contact')}
                  className="pac-nav-link block w-full text-left"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navigation;