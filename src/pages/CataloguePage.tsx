import { useState } from 'react';
import { Search, Filter, Grid3X3, Grid2X2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import ArtworkCard from '@/components/ArtworkCard';
import { artworks } from '@/data/artworks';

const CataloguePage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('title');
  const [filterBy, setFilterBy] = useState('all');
  const [viewMode, setViewMode] = useState('grid3');
  const [favorites, setFavorites] = useState<string[]>([]);

  const handleToggleFavorite = (id: string) => {
    setFavorites(prev =>
      prev.includes(id)
        ? prev.filter(fav => fav !== id)
        : [...prev, id]
    );
  };

  const filteredArtworks = artworks.filter(artwork => {
    const matchesSearch = artwork.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         artwork.artist.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (filterBy === 'all') return matchesSearch;
    if (filterBy === 'favorites') return matchesSearch && favorites.includes(artwork.id);
    
    return matchesSearch && artwork.artist.toLowerCase().includes(filterBy.toLowerCase());
  });

  const sortedArtworks = [...filteredArtworks].sort((a, b) => {
    switch (sortBy) {
      case 'artist':
        return a.artist.localeCompare(b.artist);
      case 'year':
        return b.year - a.year;
      case 'title':
      default:
        return a.title.localeCompare(b.title);
    }
  });

  const gridCols = viewMode === 'grid3' ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' : 'grid-cols-1 md:grid-cols-2';

  return (
    <div className="pt-16 min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-gallery-border bg-background/95 backdrop-blur-sm sticky top-16 z-40">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-6">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="serif-heading text-3xl font-light mb-2">Art Catalogue</h1>
              <p className="text-muted-foreground">
                {sortedArtworks.length} works available
              </p>
            </div>

            {/* Controls */}
            <div className="flex flex-col sm:flex-row gap-3">
              {/* Search */}
              <div className="relative">
                <Search size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground" />
                <Input
                  placeholder="Search artworks..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-full sm:w-64"
                />
              </div>

              {/* Sort */}
              <Select value={sortBy} onValueChange={setSortBy}>
                <SelectTrigger className="w-full sm:w-40">
                  <SelectValue placeholder="Sort by" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="title">Title</SelectItem>
                  <SelectItem value="artist">Artist</SelectItem>
                  <SelectItem value="year">Year</SelectItem>
                </SelectContent>
              </Select>

              {/* Filter */}
              <Select value={filterBy} onValueChange={setFilterBy}>
                <SelectTrigger className="w-full sm:w-40">
                  <Filter size={16} className="mr-2" />
                  <SelectValue placeholder="Filter" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Works</SelectItem>
                  <SelectItem value="favorites">Favorites</SelectItem>
                  <SelectItem value="gormley">Gormley</SelectItem>
                  <SelectItem value="kiefer">Kiefer</SelectItem>
                  <SelectItem value="fontana">Fontana</SelectItem>
                  <SelectItem value="lewitt">LeWitt</SelectItem>
                  <SelectItem value="valdés">Valdés</SelectItem>
                  <SelectItem value="katz">Katz</SelectItem>
                </SelectContent>
              </Select>

              {/* View mode */}
              <div className="flex bg-muted rounded-lg p-1">
                <Button
                  variant={viewMode === 'grid3' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid3')}
                  className="px-3"
                >
                  <Grid3X3 size={16} />
                </Button>
                <Button
                  variant={viewMode === 'grid2' ? 'default' : 'ghost'}
                  size="sm"
                  onClick={() => setViewMode('grid2')}
                  className="px-3"
                >
                  <Grid2X2 size={16} />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Gallery Grid */}
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        {sortedArtworks.length === 0 ? (
          <div className="text-center py-16">
            <p className="text-muted-foreground text-lg">No artworks found matching your criteria.</p>
          </div>
        ) : (
          <div className={`grid ${gridCols} gap-8`}>
            {sortedArtworks.map((artwork) => (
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
                isFavorite={favorites.includes(artwork.id)}
                onToggleFavorite={handleToggleFavorite}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default CataloguePage;