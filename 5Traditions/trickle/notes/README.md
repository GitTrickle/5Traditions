# Animation Experience Project

This project combines three distinct animation sequences into a seamless interactive experience using React components with WebGL and GSAP animations.

## Project Structure

### Components
- **Pentagram Animation (A)**: Opening scene with animated SVG pentagram using stroke animations that users can click to proceed
- **Entrance Animation (B)**: GSAP-powered scroll-triggered animation with video and image scaling effects  
- **Image Slider (C)**: WebGL-based image slider with Three.js displacement effects and interactive pagination

### Build Order & Flow
A → B → C (Pentagram → Entrance → Image Slider)

1. **Scene A**: Pentagram draws itself over 4 seconds, becomes clickable, fades to black on click
2. **Scene B**: Video plays with scroll-triggered scaling animation, transitions when scroll complete  
3. **Scene C**: Interactive WebGL image slider with displacement shader effects

### Key Features
- Seamless fade transitions between scenes using React state management
- Click interaction on pentagram completion with visual feedback
- GSAP ScrollTrigger animations with proper cleanup
- WebGL displacement effects using Three.js shaders
- Responsive design across all animation sequences
- Error boundaries and proper error handling

### External Dependencies
- React 18 (production build)
- GSAP (ScrollTrigger, TweenLite)
- Three.js for WebGL rendering
- ImagesLoaded for asset management
- Babel standalone for JSX compilation

### Assets Used
- Pentagram texture mask: `pentagram-texture.json`
- Rotation video: `rotation-video.json` 
- Pentagram static image: `pentagram-image.json`
- Multiple effect images for WebGL slider transitions

## Development Notes
- Each scene is self-contained with proper error handling and cleanup
- Transitions managed through React state with fade overlays
- Styles consolidated to prevent conflicts between components
- WebGL shaders use fragment/vertex shader approach for displacement effects
- ScrollTrigger instances properly cleaned up to prevent memory leaks
