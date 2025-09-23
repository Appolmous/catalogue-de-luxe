import { Artwork } from '@/data/artworks';

interface ArtworkCardProps extends Artwork {
  onClick: () => void;
}

const ArtworkCard = ({ artist, title, images, backgroundStyle, onClick }: ArtworkCardProps) => {
  return (
    <div className="pac-artwork-card fade-in" onClick={onClick}>
      <div 
        className="w-full h-96 flex items-center justify-center relative overflow-hidden"
        style={{ 
          background: backgroundStyle || '#fafafa',
          flexDirection: images.length === 2 ? 'row' : 'column',
          gap: images.length === 2 ? '8px' : '0'
        }}
      >
        {images.length === 2 ? (
          <>
            <img 
              src={images[0]} 
              alt={`${title} by ${artist}`}
              className="w-1/2 h-full object-cover"
            />
            <img 
              src={images[1]} 
              alt={`${title} by ${artist} - view 2`}
              className="w-1/2 h-full object-cover"
            />
          </>
        ) : images.length === 1 ? (
          <img 
            src={images[0]} 
            alt={`${title} by ${artist}`}
            className="w-full h-full object-cover"
          />
        ) : (
          // Abstract backgrounds for artworks without images
          backgroundStyle === 'linear-gradient(90deg, #2a2a2a 55%, #f0f0f0 55%)' ? (
            <div 
              className="w-24 h-24 bg-gray-100 absolute right-20"
              style={{ backgroundColor: '#f0f0f0' }}
            />
          ) : backgroundStyle === 'linear-gradient(180deg, #f0f0f0 70%, #2a2a2a 70%)' ? (
            <div 
              className="w-20 h-20 absolute top-14"
              style={{ backgroundColor: '#2a2a2a' }}
            />
          ) : null
        )}
      </div>
      
      <div className="p-10 text-left">
        <h3 className="pac-artwork-title">{artist}</h3>
        <p className="pac-artwork-subtitle">{title}</p>
        <button className="pac-express-btn">
          Express Interest
        </button>
      </div>
    </div>
  );
};

export default ArtworkCard;