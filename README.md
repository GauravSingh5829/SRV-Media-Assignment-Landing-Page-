# Premier Schools Exhibition - Landing Page

A premium, fully responsive, and accessible landing page designed for the Premier Schools Exhibition. Built with pure, semantic HTML5, custom CSS (BEM naming convention), and Vanilla JavaScript—fully complying with W3C standards and WCAG 2.2 AA accessibility guidelines.

## 🚀 Live Demo & Repository
- **Live URL**: [srv-media-assignment-landing-page-b.vercel.app](https://srv-media-assignment-landing-page-b.vercel.app/)
- **GitHub Repository**: [GauravSingh5829/SRV-Media-Assignment-Landing-Page-](https://github.com/GauravSingh5829/SRV-Media-Assignment-Landing-Page-)

---

## ✨ Features

### 1. Interactive Sliders & Collage
- **Dual-Axis Hero Collage**: Features an autoplaying multi-column scroll effect (vertical/horizontal offsets) with a dedicated pause button and keyboard controls.
- **Alternating Sling Logo Scroll**: Continuous marquee logo streams for participating schools that loop in alternating left-to-right and right-to-left directions. Pauses automatically on hover or keyboard focus.
- **School Card Mobile Picker**: Displays 4 static cards on desktop, converting to a swipeable horizontal grid on mobile with scroll snapping and dynamically generated, clickable pagination dots.
- **Exhibition Slider**: Scroll-snapping interactive slider displaying premium cards.

### 2. High-Fidelity Responsive Design
- Structured completely with custom CSS media queries (`max-width: 1400px`, `720px`, and `460px`) for pixel-perfect display across Chrome, Firefox, Safari, Edge, iOS, and Android.
- Desktop layout remains completely preserved, while mobile views leverage responsive flex wrapping, adjusted paddings, and custom font scaling.
- Custom mobile footer alignment including copyright wrapping (`Copyright 2025 | All rights reserved. <br> Premier Schools Exhibition`) and aligned footer logo translation.

### 3. WCAG 2.2 AA Accessibility Compliance
- **Keyboard Navigation**: Dedicated outline rings visible only during keyboard tab focusing (`:focus-visible`).
- **Skip Link**: Top-level "Skip to main content" link targeting `<main id="main">` with programmatic focus transition.
- **ARIA & Markup Roles**: Proper role definitions (`role="region"`, `role="group"`, `aria-label`, `aria-controls`, `aria-current`) on sliders and custom controls.
- **Reduced Motion Support**: Listens to system preferences (`prefers-reduced-motion: reduce`) via both media queries and JS to immediately pause complex marquee loops and vertical collage animations.

---

## 📁 Project Structure

```
├── assets/                  # Images, custom SVG badges, and typography fonts
├── index.html               # Semantic HTML5 layout
├── styles.css               # BEM-compliant stylesheet with utility variables
├── script.js                # Vanilla JavaScript slider & animation controls
└── README.md                # Project documentation
```

---

## 🛠️ Local Setup & Running

Since the project uses vanilla technologies, you can run it directly:

1. **Clone the repository**:
   ```bash
   git clone https://github.com/GauravSingh5829/SRV-Media-Assignment-Landing-Page-.git
   cd SRV-Media-Assignment-Landing-Page-
   ```

2. **Run a local server**:
   You can open `index.html` directly in your browser. Alternatively, serve it locally using Python:
   ```bash
   python -m http.server 8000
   ```
   Then open `http://localhost:8000` in your web browser.

---

## 🔧 Technologies Used
- **Semantic Markup**: HTML5
- **Styling**: Vanilla CSS (CSS Custom Properties, Flexbox, CSS Grid)
- **Programming Language**: Vanilla JavaScript (ES6+)
- **Hosting Platform**: Vercel
- **Version Control**: Git / GitHub
