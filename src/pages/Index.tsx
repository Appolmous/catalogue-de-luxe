import { useState, useEffect } from 'react';
import Navigation from '@/components/Navigation';
import ArtworkCard from '@/components/ArtworkCard';
import ContactModal from '@/components/ContactModal';
import { artworks } from '@/data/artworks';
import { Users, Star, Lock } from 'lucide-react';
import heroBackground from '@/assets/hero-brushstroke.jpg';

const Index = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedArtwork, setSelectedArtwork] = useState('');

  const handleArtworkClick = (artist: string, title: string) => {
    setSelectedArtwork(`${artist} - ${title}`);
    setModalOpen(true);
  };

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
  };

  // Scroll animations
  useEffect(() => {
    const observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.fade-in').forEach(el => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  // Header scroll effect
  useEffect(() => {
    const handleScroll = () => {
      const header = document.querySelector('header');
      if (header) {
        if (window.scrollY > 100) {
          header.style.backgroundColor = 'rgba(255,255,255,0.98)';
        } else {
          header.style.backgroundColor = 'rgba(255,255,255,0.95)';
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section id="home" className="pac-hero flex items-center justify-center text-center">
        <div 
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${heroBackground})` }}
        />
        <div className="pac-hero-content max-w-4xl mx-auto px-8">
          <h1 className="text-white">Private Art Catalogue</h1>
          <p className="pac-hero-subtitle text-white">
            Connecting collectors discreetly, commission-free
          </p>
          <button 
            onClick={() => scrollToSection('catalog')}
            className="pac-cta bg-white text-black border-white hover:bg-transparent hover:text-white"
          >
            View Collection
          </button>
        </div>
      </section>

      {/* Why PAC Section */}
      <section id="about" className="py-32 bg-muted/20">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="pac-section-title fade-in">Waarom PAC</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-20 mt-16">
            <div className="pac-feature text-center p-10 fade-in">
              <div className="pac-feature-number text-center">01</div>
              <div className="flex justify-center mb-8">
                <Users size={48} className="text-muted-foreground" />
              </div>
              <h3>Direct Collector to Collector</h3>
              <p className="text-muted-foreground max-w-sm mx-auto leading-relaxed">
                Wij verbanden verzamelaars rechtstreeks, zonder commissies of veilingen. Pure verbinding tussen passie en kunst.
              </p>
            </div>

            <div className="pac-feature text-center p-10 fade-in">
              <div className="pac-feature-number text-center">02</div>
              <div className="flex justify-center mb-8">
                <Star size={48} className="text-muted-foreground" />
              </div>
              <h3>Curated & Exclusive</h3>
              <p className="text-muted-foreground max-w-sm mx-auto leading-relaxed">
                Alle werken zijn zorgvuldig geselecteerd door een bestaand netwerk van ervaren verzamelaars.
              </p>
            </div>

            <div className="pac-feature text-center p-10 fade-in">
              <div className="pac-feature-number text-center">03</div>
              <div className="flex justify-center mb-8">
                <Lock size={48} className="text-muted-foreground" />
              </div>
              <h3>Discreet & Secure</h3>
              <p className="text-muted-foreground max-w-sm mx-auto leading-relaxed">
                Toegang is enkel op uitnodiging. Privacy en discretie zijn gegarandeerd voor alle partijen.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Artworks Section */}
      <section id="catalog" className="py-32 bg-background">
        <div className="max-w-7xl mx-auto px-8">
          <h2 className="pac-section-title fade-in">Current Collection</h2>
          <p className="text-center text-muted-foreground text-lg mb-20 font-serif italic fade-in">
            Carefully curated pieces from distinguished private collections
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-16 mt-20">
            {artworks.map((artwork) => (
              <ArtworkCard
                key={artwork.id}
                {...artwork}
                onClick={() => handleArtworkClick(artwork.artist, artwork.title)}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Footer/Contact */}
      <footer id="contact" className="py-20 bg-foreground text-background text-center">
        <div className="max-w-7xl mx-auto px-8">
          <div className="mb-10">
            <div className="pac-logo text-background text-4xl mb-5">PAC</div>
            <p className="font-serif italic opacity-70">
              Private Art Catalogue - Connecting collectors discreetly
            </p>
          </div>
          <div className="border-t border-background/20 pt-8">
            <p className="text-sm opacity-50 font-serif tracking-wide">
              © 2024 Private Art Catalogue. All rights reserved.
            </p>
          </div>
        </div>
      </footer>

      <ContactModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        artworkTitle={selectedArtwork}
      />
    </div>
  );
};

export default Index;