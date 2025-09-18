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
      
      {/* Book Cover Section */}
      <BookCover />
      
      {/* Featured Works Preview */}
      <section className="py-16 bg-muted/20">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="serif-heading text-3xl md:text-4xl font-light mb-4">
              Featured Works
            </h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              A curated selection from our exclusive collection of contemporary masterpieces
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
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
    </div>
  );
};

export default Index;
