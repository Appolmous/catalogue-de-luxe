import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen } from 'lucide-react';
import { Button } from '@/components/ui/button';

const BookCover = () => {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background via-muted/20 to-accent/5 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-20 w-64 h-64 bg-accent/10 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-20 w-48 h-48 bg-accent/5 rounded-full blur-2xl"></div>
      
      <div className="max-w-4xl mx-auto text-center px-6 relative z-10">
        {/* Book icon */}
        <div className="mb-8 flex justify-center">
          <div className="p-6 bg-card border border-gallery-border rounded-lg shadow-lg">
            <BookOpen size={48} className="text-accent" />
          </div>
        </div>

        {/* Main heading */}
        <h1 className="serif-heading text-5xl md:text-7xl font-light mb-6 tracking-tight">
          Private Art
          <span className="block gold-gradient bg-clip-text text-transparent">
            Catalogue
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-xl md:text-2xl text-muted-foreground mb-4 font-light leading-relaxed max-w-2xl mx-auto">
          Discover exclusive contemporary artworks from the world's most celebrated artists
        </p>

        {/* Featured artists preview */}
        <p className="text-sm text-muted-foreground mb-12 tracking-wider uppercase">
          Featuring works by Antony Gormley • Nathalie Katz • Anselm Kiefer • Lucio Fontana • Sol LeWitt • Manolo Valdés
        </p>

        {/* CTA Button */}
        <Link to="/catalogue">
          <Button 
            size="lg" 
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-6 text-lg catalogue-transition group"
          >
            Open Catalogue
            <ArrowRight size={20} className="ml-2 group-hover:translate-x-1 transition-transform" />
          </Button>
        </Link>

        {/* Bottom text */}
        <div className="mt-16 text-xs text-muted-foreground tracking-widest uppercase">
          Curated Collection • 2024
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-px h-16 bg-gradient-to-b from-accent to-transparent"></div>
      </div>
    </section>
  );
};

export default BookCover;