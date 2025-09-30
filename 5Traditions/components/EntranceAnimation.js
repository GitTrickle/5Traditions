function EntranceAnimation({ onComplete }) {
  const [scrollProgress, setScrollProgress] = React.useState(0);
  const [isComplete, setIsComplete] = React.useState(false);
  const [showVideo, setShowVideo] = React.useState(false);
  const [fadeOverlay, setFadeOverlay] = React.useState(false);
  
  React.useEffect(() => {
    // Load PNG first, then video after PNG loads
    const pentagramImg = new Image();
    pentagramImg.onload = () => {
      // PNG loaded, now show video
      setShowVideo(true);
    };
    pentagramImg.src = "https://pub-4794858a5f144fa4aab3cf8180c4c73b.r2.dev/Pent.png";

    let scrollTimeout;
    const handleScroll = () => {
      const scrollTop = window.pageYOffset;
      const windowHeight = window.innerHeight;
      const progress = Math.min(scrollTop / (windowHeight * 1.5), 1);
      
      setScrollProgress(progress);
      
      // Clear existing timeout
      clearTimeout(scrollTimeout);
      
      // Set new timeout for completion
      scrollTimeout = setTimeout(() => {
        if (progress > 0.9 && !isComplete) {
          setIsComplete(true);
          setFadeOverlay(true);
          setTimeout(() => {
            if (onComplete) onComplete();
          }, 800);
        }
      }, 150);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    
    // Create scrollable content
    document.body.style.height = '250vh';
    
    return () => {
      window.removeEventListener('scroll', handleScroll);
      document.body.style.height = 'auto';
      clearTimeout(scrollTimeout);
    };
  }, [onComplete, isComplete]);

  const imageScale = 1 + (scrollProgress * 2);
  const videoScale = 1 + (scrollProgress * 0.5);

  try {
    return (
      <div 
        className="entrance-wrapper-fixed" 
        data-name="entrance-animation" 
        data-file="components/EntranceAnimation.js"
      >
        {/* Pentagram behind video */}
        <div className="entrance-pentagram-mask">
          <img 
            src="https://pub-4794858a5f144fa4aab3cf8180c4c73b.r2.dev/Pent.png" 
            alt="Pentagram" 
            style={{
              transform: `scale(${imageScale})`,
              transformOrigin: 'center center'
            }}
          />
        </div>
        
        {/* Video on top with zoom effect */}
        <div className="entrance-video-bg">
          {showVideo && (
            <video 
              autoPlay 
              muted 
              playsInline 
              loop
              style={{
                transform: `translateY(60px) scale(${videoScale})`,
                transformOrigin: 'center center'
              }}
            >
              <source src="https://pub-4794858a5f144fa4aab3cf8180c4c73b.r2.dev/ImgRot.mp4" type="video/mp4" />
            </video>
          )}
        </div>
        
        {/* Fade to black overlay */}
        {fadeOverlay && (
          <div className="entrance-fade-overlay" />
        )}
      </div>
    );
  } catch (error) {
    console.error('EntranceAnimation component error:', error);
    return <div>Loading animation...</div>;
  }
}
