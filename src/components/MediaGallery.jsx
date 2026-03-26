import { useState, useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, Play } from 'lucide-react';
import './MediaGallery.css';

const MediaGallery = ({ media }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const videoRef = useRef(null);

  useEffect(() => {
    let timer;
    if (isPlaying && media.length > 1) {
      timer = setInterval(() => {
        setCurrentIndex((prev) => (prev === media.length - 1 ? 0 : prev + 1));
      }, 10000); // 10 second delay minimum
    }
    return () => clearInterval(timer);
  }, [isPlaying, media]);

  const goToPrev = () => {
    setCurrentIndex(prev => prev === 0 ? media.length - 1 : prev - 1);
    setIsPlaying(false);
  };
  
  const goToNext = () => {
    setCurrentIndex(prev => prev === media.length - 1 ? 0 : prev + 1);
    setIsPlaying(false);
  };

  return (
    <div className="media-gallery">
      <div className="main-media glass-panel">
        {media[currentIndex].type === 'image' ? (
          <img src={media[currentIndex].url} alt="Product" className="media-item" />
        ) : (
          <div className="video-container">
            <video 
              ref={videoRef}
              src={media[currentIndex].url} 
              className="media-item video"
              autoPlay 
              muted 
              controls
            />
          </div>
        )}
        
        {media.length > 1 && (
          <>
            <button className="gallery-nav prev flex-center" onClick={goToPrev}><ChevronLeft size={24} /></button>
            <button className="gallery-nav next flex-center" onClick={goToNext}><ChevronRight size={24} /></button>
          </>
        )}
      </div>
      
      <div className="thumbnails flex-center">
        {media.map((item, idx) => (
          <div 
            key={idx} 
            className={`thumbnail ${idx === currentIndex ? 'active' : ''}`}
            onClick={() => { setCurrentIndex(idx); setIsPlaying(false); }}
          >
            {item.type === 'image' ? (
              <img src={item.url} alt={`Thumb ${idx}`} />
            ) : (
              <div className="video-thumb flex-center">
                <Play size={20} />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};
export default MediaGallery;
