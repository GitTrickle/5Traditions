When user complains about code changes
- Only modify the specific issue mentioned, do not change other working parts
- Maintain original z-index and layer ordering unless explicitly requested to change
- Focus on loading order and timing issues rather than structural changes
- Preserve existing functionality while fixing the reported problem
- Do not make unnecessary changes to working code when fixing unrelated issues

When working with tarot card designs
- Always maintain the natural proportions of images - scale uniformly, never adjust width/height separately
- Remove overlay boxes that cover the card artwork
- Design layouts that respect tarot card aesthetics with proper spacing
- Add 3D hover effects that enhance the card experience without breaking slider functionality

When user provides complex custom implementations
- NEVER replace sophisticated code with simplified versions without explicit permission
- Preserve original WebGL shaders, Three.js implementations, and custom animations
- If the original code doesn't work, debug and fix it rather than rebuilding from scratch
- Respect the time and effort invested in complex custom solutions

When user creates custom UI components
- NEVER remove user-created UI elements (cards, containers, layouts) without explicit permission
- Preserve both the functionality AND the visual design elements the user has built
- When integrating new features, maintain existing UI components that house the content
- Only modify UI elements when specifically requested to do so
