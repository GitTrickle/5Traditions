class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error) {
    return { hasError: true, error };
  }

  componentDidCatch(error, errorInfo) {
    console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-gray-50">
          <div className="text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong</h1>
            <p className="text-gray-600 mb-4">We're sorry, but something unexpected happened.</p>
            <button onClick={() => window.location.reload()}>Reload Page</button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function App() {
  const [currentScene, setCurrentScene] = React.useState('pentagram'); // pentagram, entrance, slider
  const [isTransitioning, setIsTransitioning] = React.useState(false);
  const lenisRef = React.useRef(null);

  // Initialize Lenis smooth scroll
  React.useEffect(() => {
    if (window.Lenis && currentScene !== 'pentagram') {
      lenisRef.current = new window.Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        gestureOrientation: 'vertical',
        normalizeWheel: true,
        smoothTouch: false
      });

      function raf(time) {
        lenisRef.current?.raf(time);
        requestAnimationFrame(raf);
      }
      requestAnimationFrame(raf);

      return () => {
        lenisRef.current?.destroy();
      };
    }
  }, [currentScene]);

  const transitionToScene = React.useCallback((nextScene) => {
    if (isTransitioning) return;
    
    setIsTransitioning(true);
    
    // Destroy current Lenis instance during transition
    if (lenisRef.current) {
      lenisRef.current.destroy();
      lenisRef.current = null;
    }
    
    setTimeout(() => {
      setCurrentScene(nextScene);
      setTimeout(() => {
        setIsTransitioning(false);
      }, 300);
    }, 800);
  }, [isTransitioning]);

  try {
    return (
      <div data-name="app" data-file="app.js">
        {/* React-managed transition overlay - no manual DOM manipulation */}
        {isTransitioning && (
          <div 
            style={{
              position: 'fixed',
              inset: 0,
              background: 'black',
              zIndex: 9999,
              transition: 'opacity 1s ease'
            }}
          />
        )}
        
        {currentScene === 'pentagram' && (
          <PentagramAnimation onComplete={() => transitionToScene('entrance')} />
        )}
        {currentScene === 'entrance' && (
          <EntranceAnimation onComplete={() => transitionToScene('slider')} />
        )}
        {currentScene === 'slider' && (
          <ImageSlider />
        )}
      </div>
    );
  } catch (error) {
    console.error('App component error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <ErrorBoundary>
    <App />
  </ErrorBoundary>
);