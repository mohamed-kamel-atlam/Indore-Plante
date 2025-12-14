# 🌿 Indore Plante

Your Premium Indoor Plant E-Commerce Platform

![Version](https://img.shields.io/badge/version-1.0.0-green)
![License](https://img.shields.io/badge/license-ISC-blue)
![Status](https://img.shields.io/badge/status-Active-brightgreen)

---

## 📖 About Project

**Indore Plante** is a modern, responsive e-commerce website dedicated to bringing nature into your home and office. We provide high-quality indoor plants with fast delivery, excellent customer service, and a 30-day free trial guarantee.

This project showcases a beautifully designed plant shop featuring:

- Smooth animations and interactive components
- Fully responsive design for all devices
- SEO-optimized content
- Professional product showcase
- Customer review carousel
- Newsletter subscription integration

---

## ✨ Key Features

- 🎨 **Responsive Design** - Seamless experience on mobile, tablet, and desktop
- ⚡️ **Fast Performance** - Optimized assets and smooth animations
- 🔍 **SEO Optimized** - Complete meta tags and structured data
- 📱 **Mobile First** - Built with mobile-first approach
- 🎭 **Smooth Animations** - Engaging scroll reveal effects
- 🛍 **E-Commerce Ready** - Product showcase, reviews, and newsletter
- 🎯 **User-Friendly** - Intuitive navigation and clear call-to-actions

---

## 🛠 Technologies Used

| Technology      | Purpose                         | Version |
| --------------- | ------------------------------- | ------- |
| HTML5           | Semantic markup                 | Latest  |
| Tailwind CSS    | Utility-first styling           | 4.1.13  |
| JavaScript      | Interactive functionality       | ES6+    |
| Swiper.js       | Product carousel/reviews slider | 12.x    |
| ScrollReveal.js | Scroll animation effects        | 4.0.9   |
| Remix Icons     | Icon library                    | 4.6.0   |
| Google Fonts    | Typography (Jost, Lobster)      | Latest  |

---

## 📦 Installation & Setup

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn package manager
- Code editor (VS Code recommended)

### Quick Start

**1. Clone the repository**

```bash
git clone https://github.com/yourusername/indore-plante.git
cd indore-plante
```

**2. Install dependencies**

```bash
npm install
```

**3. Configure Tailwind CSS**

Update `tailwind.config.js`:

```javascript
module.exports = {
  content: ["./**/*.html"],
  theme: {
    extend: {},
  },
  plugins: [],
};
```

**4. Build Tailwind CSS**

```bash
npx tailwindcss -i ./src/input.css -o ./src/output.css --watch
```

**5. Open in browser**

- Use VS Code Live Server extension, or
- Open `index.html` directly in your browser

---

## 📁 Project Structure

```
indore-plante/
├── index.html              # Main HTML file
├── package.json            # Project dependencies
├── tailwind.config.js      # Tailwind CSS configuration
├── main.js                 # JavaScript functionality
├── scrollreveal.min.js     # Scroll animation library
├── src/
│   ├── input.css           # Custom CSS styles
│   └── output.css          # Compiled Tailwind CSS
├── Images/                 # Project assets
│   ├── favicon.ico
│   ├── home.png
│   ├── cart-1.png to cart-4.png
│   ├── plant-1.png, plant-2.png
│   ├── leaf-*.png
│   ├── review-*.jpg
│   ├── floral-1.png
│   └── [other images]
└── README.md               # This file
```

---

## 🎯 Page Sections

### 1. Header & Navigation

- Fixed navbar with responsive menu
- Hamburger menu for mobile devices
- Active link highlighting based on scroll position
- Logo and brand name

### 2. Home Section

- Hero headline and subheading
- Call-to-action buttons
- Featured plant image
- Decorative blur elements

### 3. Services Section

- 4 service cards highlighting benefits
- Icons and descriptions
- Grid layout responsive design

### 4. About Us Section

- Company story and mission
- Decorative leaf elements
- Feature highlights

### 5. Popular Plants Section

- Product grid showcase (1-4 columns responsive)
- Plant cards with pricing
- Hover animations
- Star ratings and reviews

### 6. Reviews Section

- Customer testimonials
- Swiper carousel slider
- Pagination controls
- 3-column responsive layout

### 7. Newsletter Section

- Email subscription form
- Call-to-action messaging
- Form validation ready

### 8. Footer

- Social media links
- Quick navigation links
- Company information
- Copyright notice
- Decorative footer image

---

## 🎨 Design System

### Color Palette

```
Primary Green:    #065f46 (Deep Green)
Secondary Green:  #047857 (Bright Green)
Accent Yellow:    #fbbf24 (Warm Yellow)
Dark Background:  #1f2937 (Charcoal)
Light Text:       #f3f4f6 (Off White)
```

### Typography

- **Heading Font:** Lobster (Google Fonts)
- **Body Font:** Jost (Google Fonts)
- **Sizes:** Responsive scaling (3xl to 5xl for headings)

### Spacing & Layout

- **Container max-width:** 1200px
- **Padding:** 20px (mobile), responsive for larger screens
- **Gap spacing:** 5-8 units (Tailwind)

---

## 📱 Responsive Breakpoints

| Breakpoint | Width   | Device       | Layout        |
| ---------- | ------- | ------------ | ------------- |
| Mobile     | < 640px | Small phones | Single column |
| SM         | 640px   | Large phones | 2-column grid |
| MD         | 768px   | Tablets      | 2-column grid |
| LG         | 1024px  | Laptops      | 4-column grid |
| XL         | 1280px  | Desktops     | Full layout   |

---

## 🚀 Features Implementation

### JavaScript Functionality

- **Hamburger Menu:** Toggle mobile navigation with smooth transitions
- **Smooth Scrolling:** scroll-smooth CSS property for page navigation
- **Active Links:** Highlight current section in navigation dynamically
- **Scroll-Up Button:** Display/hide based on scroll position (400px threshold)
- **Header Shadow:** Add shadow on scroll (600px threshold)
- **Swiper Integration:** Product carousel and reviews slider with pagination

### CSS Animations

- Fade-in scroll reveals
- Hover scale effects
- Translate animations
- Rotating animations
- Scale-bounce effects

---

## 🔍 SEO Optimization

✅ **Implemented Features:**

- Meta descriptions
- Keywords optimization
- Open Graph tags (social sharing)
- Twitter Card integration
- Canonical URLs
- Robots meta tag
- Author and copyright info
- Theme color meta tag
- Mobile viewport optimization
- Semantic HTML5 structure
- Alt text for all images

---

## 🌐 Browser Support

| Browser       | Support | Version |
| ------------- | ------- | ------- |
| Chrome        | ✅ Yes  | Latest  |
| Firefox       | ✅ Yes  | Latest  |
| Safari        | ✅ Yes  | Latest  |
| Edge          | ✅ Yes  | Latest  |
| Mobile Chrome | ✅ Yes  | Latest  |
| Mobile Safari | ✅ Yes  | Latest  |

---

## 📝 Customization Guide

### Change Colors

Update `src/input.css` and `tailwind.config.js`:

```css
/* Example: Change primary green to blue */
@apply bg-blue-900; /* Replace green-950 */
```

### Update Content

Edit sections in `index.html`:

- Update plant names and descriptions
- Change prices and product details
- Modify testimonials
- Update contact information

### Add More Products

Duplicate product cards in the "Popular Plants" section and update:

- Product image
- Plant name
- Price
- Description

### Modify Animations

Edit animation timings in `main.js`:

```javascript
const sr = ScrollReveal({
  origin: "top",
  distance: "60px", // Modify distance
  duration: 2500, // Change duration
  delay: 300, // Adjust delay
  reset: true,
});
```

---

## 📧 Contact & Support

- **Email:** support@indoreplante.com
- **Website:** https://indore-plants-atlam.netlify.app
- **Social Media:** Instagram, Facebook, Twitter

---

## 📄 License

This project is licensed under the **ISC License**.

Copyright © Lightcode. All rights reserved.

---

## 👨‍💻 Contributing

Contributions are welcome! Please feel free to:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 🎓 Learning Resources

- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Swiper.js Documentation](https://swiperjs.com/)
- [ScrollReveal Documentation](https://scrollrevealjs.org/)
- [MDN Web Docs](https://developer.mozilla.org/)

---

## ⭐️ Acknowledgments

- Tailwind CSS for the amazing utility-first framework
- Remix Icon for beautiful icons
- Swiper for smooth carousel functionality
- ScrollReveal for scroll animations

---

## 📅 Last Updated

August 2025

---

Made with ❤️ for plant lovers everywhere 🌱
