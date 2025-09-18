import { Link } from 'react-router-dom';
import { Heart, Eye, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';

interface ArtworkCardProps {
  id: string;
  title: string;
  artist: string;
  year: number;
  medium: string;
  dimensions: string;
  image: string;
  price?: string;
  isFavorite?: boolean;
  onToggleFavorite?: (id: string) => void;
}

const ArtworkCard = ({
  id,
  title,
  artist,
  year,
  medium,
  dimensions,
  image,
  price,
  isFavorite = false,
  onToggleFavorite,
}: ArtworkCardProps) => {
  return (
    <Card className="group overflow-hidden border-gallery-border hover:border-accent/50 artwork-hover bg-card/50 backdrop-blur-sm">
      <div className="relative overflow-hidden">
        {/* Main artwork image */}
        <Link to={`/artwork/${id}`}>
          <div className="aspect-[4/5] overflow-hidden bg-muted">
            <img
              src={image}
              alt={`${title} by ${artist}`}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            />
          </div>
        </Link>

        {/* Hover overlay with actions */}
        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300 flex items-center justify-center opacity-0 group-hover:opacity-100">
          <div className="flex space-x-2">
            <Button
              size="sm"
              variant="secondary"
              className="bg-background/90 text-foreground hover:bg-background"
              asChild
            >
              <Link to={`/artwork/${id}`}>
                <Eye size={16} />
              </Link>
            </Button>
            <Button
              size="sm"
              variant="secondary"
              className="bg-background/90 text-foreground hover:bg-background"
              onClick={() => onToggleFavorite?.(id)}
            >
              <Heart size={16} className={isFavorite ? 'fill-accent text-accent' : ''} />
            </Button>
            <Button
              size="sm"
              variant="secondary"
              className="bg-background/90 text-foreground hover:bg-background"
            >
              <Download size={16} />
            </Button>
          </div>
        </div>

        {/* Price badge */}
        {price && (
          <div className="absolute top-4 right-4 bg-background/95 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-medium">
            {price}
          </div>
        )}
      </div>

      <CardContent className="p-6">
        <Link to={`/artwork/${id}`} className="block">
          <h3 className="serif-heading text-lg font-medium mb-2 group-hover:text-accent transition-colors">
            {title}
          </h3>
          <p className="text-muted-foreground mb-1 font-medium">{artist}</p>
          <p className="text-sm text-muted-foreground mb-2">{year}</p>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {medium}
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            {dimensions}
          </p>
        </Link>
      </CardContent>
    </Card>
  );
};

export default ArtworkCard;