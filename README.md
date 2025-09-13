# PromptVortex

![PromptVortex Banner](banner.png)

A dynamic web animation warping Midjourney-inspired text prompts into a vortex, with CRT post-processing via WebGL.

## Features
- Time-based text distortion (rotation, customizable speed/direction/patterns).
- Smooth logo fade-in via character interpolation.
- Mobile-optimized (slower speed, simpler text).
- WebGL shaders for CRT effects (curvature, chroma shift, scanlines, vignette).
- Easy customization: colors, fonts, prompts (see comments in `animation.js`).

## Installation
1. Clone the repo:
   ```
   git clone https://github.com/Dizro/PromptVortex.git
   ```
2. Navigate to the directory:
   ```
   cd PromptVortex
   ```

## Usage
Run a local server to view (avoids CORS issues):
- Python: `python -m http.server 8000` (open http://localhost:8000/index.html).
- Or: `npx live-server` (install via `npm i -g live-server` if needed).

Edit `animation.js` for customizations.

## License
Copyright (c) 2025, Dmitriy Dubina
All rights reserved.

This software is proprietary. No copying, modification, or distribution without permission."# PromptVortex" 
