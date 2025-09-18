import BookCover from '@/components/BookCover';
import Navigation from '@/components/Navigation';
import ArtworkCard from '@/components/ArtworkCard';
import { getFeaturedArtworks } from '@/data/artworks';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { Button } from '@/components/ui/button';

const Index = () => {
  const featuredWorks = getFeaturedArtworks(4);

  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Featured Works - Immediate Prominence */}
      <section className="pt-20 pb-16 bg-background">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h1 className="serif-heading text-4xl md:text-6xl font-light mb-6 text-foreground">
              Private Art Catalogue
            </h1>
            <p className="text-muted-foreground text-xl max-w-3xl mx-auto leading-relaxed">
              Discover our exclusive collection of contemporary masterpieces from renowned artists
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
            {featuredWorks.map((artwork) => (
              <ArtworkCard
                key={artwork.id}
                id={artwork.id}
                title={artwork.title}
                artist={artwork.artist}
                year={artwork.year}
                medium={artwork.medium}
                dimensions={artwork.dimensions}
                image={artwork.image}
                price={artwork.price}
              />
            ))}
          </div>
          
          <div className="text-center">
            <Link to="/catalogue">
              <Button variant="outline" size="lg" className="catalogue-transition group">
                View Complete Catalogue
                <ArrowRight size={18} className="ml-2 group-hover:translate-x-1 transition-transform" />
              </Button>
            </Link>
          </div>
        </div>
      </section>
      
      {/* Book Cover Section - Secondary */}
      <section className="py-16 bg-muted/10">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <BookCover />
        </div>
      </section>
    </div>
  );
};

export default Index;
