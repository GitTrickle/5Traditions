function PentagramAnimation({ onComplete }) {
  const [isAnimationComplete, setIsAnimationComplete] = React.useState(false);
  const [isClicked, setIsClicked] = React.useState(false);

  React.useEffect(() => {
    // Animation completes after all strokes are drawn
    const timer = setTimeout(() => {
      setIsAnimationComplete(true);
    }, 4000); // Adjusted for full animation cycle

    return () => clearTimeout(timer);
  }, []);

  const handleClick = () => {
    if (isAnimationComplete && !isClicked) {
      setIsClicked(true);
      onComplete();
    }
  };

  try {
    return (
      <div 
        className="pentagram-scene" 
        onClick={handleClick}
        style={{ cursor: isAnimationComplete ? 'pointer' : 'default' }}
        data-name="pentagram-animation" 
        data-file="components/PentagramAnimation.js"
      >
        <svg viewBox="0 0 60 60">
          <mask id="alpha">
            <image 
              href="https://pub-ae7dc8b21b364cde9a59c8e164a546e9.r2.dev/Untitled394_20250922104436.png" 
              width="100%" 
              height="100%" 
              preserveAspectRatio="xMinYMin slice"
            />
          </mask>

          <g stroke="rgba(255,0,0,.25)" strokeWidth=".35" fill="none" className="anim" filter="url(#glow)">
            <circle cx="30" cy="30" r="24.65" strokeDasharray="155,155" strokeDashoffset="155"/>
            <circle cx="30" cy="30" r="20.65" strokeDasharray="130,130" strokeDashoffset="130"/>
            <path d="M 30 9.5 L 42.35 46 L 10.65 24.35 L 49.35 24.35 L 17.75 46 L 30 9.5" strokeDasharray="193,193" strokeDashoffset="193"/>
          </g>
          
          <g stroke="#ee8541" strokeWidth=".35" fill="none" className="anim" mask="url(#alpha)">
            <circle cx="30" cy="30" r="24.65" strokeDasharray="155,155" strokeDashoffset="155" />
            <circle cx="30" cy="30" r="20.65" strokeDasharray="130,130" strokeDashoffset="130" />
            <path d="M 30 9.5 L 42.35 46 L 10.65 24.35 L 49.35 24.35 L 17.75 46 L 30 9.5" strokeDasharray="193,193" strokeDashoffset="193"/>
          </g>
          
          <defs>
            <filter id="glow">
              <feGaussianBlur stdDeviation="1 1" result="glow"/>
              <feMerge>
                <feMergeNode in="glow"/>
                <feMergeNode in="glow"/>
                <feMergeNode in="glow"/>
                <feMergeNode in="glow"/>
                <feMergeNode in="glow"/>
                <feMergeNode in="glow"/>
                <feMergeNode in="glow"/>
                <feMergeNode in="glow"/>
              </feMerge>
            </filter>
          </defs>
        </svg>
        
        {isAnimationComplete && (
          <div className="click-hint">Click to continue</div>
        )}
      </div>
    );
  } catch (error) {
    console.error('PentagramAnimation component error:', error);
    return null;
  }
}