import { useState } from 'react';
import { useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, Heart, Download, Share2, Maximize2, Mail } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';
import { getArtworkById } from '@/data/artworks';

const ArtworkDetailPage = () => {
  const { id } = useParams();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);

  if (!id) return <Navigate to="/catalogue" />;

  const artwork = getArtworkById(id);
  if (!artwork) return <Navigate to="/catalogue" />;

  const handleImageClick = (index: number) => {
    setCurrentImageIndex(index);
  };

  return (
    <div className="pt-16 min-h-screen bg-background">
      {/* Back button */}
      <div className="border-b border-gallery-border">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-4">
          <Button variant="ghost" onClick={() => window.history.back()} className="mb-2">
            <ArrowLeft size={18} className="mr-2" />
            Back to Catalogue
          </Button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Image Section */}
          <div className="space-y-4">
            {/* Main image */}
            <div className="relative group">
              <div className="aspect-[4/5] bg-muted rounded-lg overflow-hidden">
                <img
                  src={artwork.images[currentImageIndex]}
                  alt={`${artwork.title} by ${artwork.artist}`}
                  className="w-full h-full object-cover cursor-pointer"
                  onClick={() => setIsFullscreen(true)}
                />
              </div>
              
              {/* Fullscreen button */}
              <Button
                variant="secondary"
                size="sm"
                className="absolute top-4 right-4 bg-background/90 hover:bg-background"
                onClick={() => setIsFullscreen(true)}
              >
                <Maximize2 size={16} />
              </Button>
            </div>

            {/* Image thumbnails */}
            {artwork.images.length > 1 && (
              <div className="flex space-x-2">
                {artwork.images.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => handleImageClick(index)}
                    className={`w-16 h-16 rounded border-2 overflow-hidden ${
                      currentImageIndex === index ? 'border-accent' : 'border-gallery-border'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`View ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Details Section */}
          <div className="space-y-6">
            <div>
              <h1 className="serif-heading text-4xl font-light mb-3">
                {artwork.title}
              </h1>
              <p className="text-xl text-muted-foreground mb-2">
                {artwork.artist}
              </p>
              <p className="text-muted-foreground mb-4">
                {artwork.year}
              </p>
              
              {/* Price badge */}
              <Badge variant="outline" className="text-lg px-4 py-2 border-accent text-accent">
                {artwork.price}
              </Badge>
            </div>

            {/* Actions */}
            <div className="flex space-x-3">
              <Button
                variant={isFavorite ? "default" : "outline"}
                onClick={() => setIsFavorite(!isFavorite)}
                className={isFavorite ? "bg-accent hover:bg-accent/90" : ""}
              >
                <Heart size={18} className={`mr-2 ${isFavorite ? 'fill-current' : ''}`} />
                {isFavorite ? 'Favorited' : 'Add to Favorites'}
              </Button>
              
              <Button variant="outline">
                <Download size={18} className="mr-2" />
                Download
              </Button>
              
              <Button variant="outline">
                <Share2 size={18} className="mr-2" />
                Share
              </Button>
            </div>

            {/* Artwork Details */}
            <Card>
              <CardHeader>
                <CardTitle className="serif-heading text-xl">Artwork Details</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="font-medium text-muted-foreground">Medium</p>
                    <p>{artwork.medium}</p>
                  </div>
                  <div>
                    <p className="font-medium text-muted-foreground">Dimensions</p>
                    <p>{artwork.dimensions}</p>
                  </div>
                  <div>
                    <p className="font-medium text-muted-foreground">Year</p>
                    <p>{artwork.year}</p>
                  </div>
                  {artwork.provenance && (
                    <div className="col-span-2">
                      <p className="font-medium text-muted-foreground">Provenance</p>
                      <p>{artwork.provenance}</p>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>

            {/* Description */}
            <Card>
              <CardContent className="pt-6">
                <p className="leading-relaxed text-muted-foreground">
                  {artwork.description}
                </p>
              </CardContent>
            </Card>

            {/* Artist Bio */}
            <Card>
              <CardHeader>
                <CardTitle className="serif-heading text-xl">About {artwork.artist}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="leading-relaxed text-muted-foreground mb-4">
                  {artwork.artistBio}
                </p>
                {artwork.exhibition && (
                  <>
                    <Separator className="my-4" />
                    <div>
                      <p className="font-medium text-muted-foreground mb-1">Recent Exhibition</p>
                      <p className="text-sm">{artwork.exhibition}</p>
                    </div>
                  </>
                )}
              </CardContent>
            </Card>

            {/* Contact for Purchase */}
            <Card className="border-accent/20 bg-accent/5">
              <CardContent className="pt-6">
                <div className="text-center">
                  <h3 className="serif-heading text-lg font-medium mb-2">
                    Interested in this work?
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    Contact us for private viewing and purchase details
                  </p>
                  <Button className="bg-accent hover:bg-accent/90 text-accent-foreground">
                    <Mail size={18} className="mr-2" />
                    Make Private Inquiry
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Fullscreen Modal */}
      {isFullscreen && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center p-4"
          onClick={() => setIsFullscreen(false)}
        >
          <img
            src={artwork.images[currentImageIndex]}
            alt={`${artwork.title} by ${artwork.artist}`}
            className="max-w-full max-h-full object-contain"
          />
          <Button
            variant="secondary"
            className="absolute top-4 right-4"
            onClick={() => setIsFullscreen(false)}
          >
            ✕
          </Button>
        </div>
      )}
    </div>
  );
};

export default ArtworkDetailPage;