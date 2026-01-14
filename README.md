# SPA Briqueterie Babahoum - Website

Professional industrial corporate website for SPA Briqueterie Babahoum, a brick manufacturing company based in Biskra, Algeria.

## 🏗️ Company Information

- **Name**: SPA Briqueterie Babahoum
- **Founded**: 26 January 1999
- **Location**: N°02 Dar Arous, Branis, Biskra – Algérie
- **Production Capacity**: 200,000 tons/year
- **Employees**: 100+
- **Surface Area**: 8 hectares

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm installed
- Modern web browser

### Installation

1. **Install dependencies**
```bash
npm install
```

2. **Run development server**
```bash
npm run dev
```

The website will open at `http://localhost:3000`

3. **Build for production**
```bash
npm run build
```

The production-ready files will be in the `dist` folder.

## 📁 Project Structure

```
briqueterie-babahoum/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx          # Navigation bar
│   │   ├── Navbar.css
│   │   ├── Hero.jsx             # Hero section
│   │   ├── Hero.css
│   │   ├── About.jsx            # About section
│   │   ├── About.css
│   │   ├── Products.jsx         # Products section
│   │   ├── Products.css
│   │   ├── ProductCard.jsx      # Product card component
│   │   ├── ProductCard.css
│   │   ├── Capacity.jsx         # Capacity section
│   │   ├── Capacity.css
│   │   ├── Contact.jsx          # Contact section
│   │   ├── Contact.css
│   │   ├── Footer.jsx           # Footer
│   │   └── Footer.css
│   ├── data/
│   │   └── products.js          # Product and company data
│   ├── App.jsx                  # Main app component
│   ├── App.css                  # Global styles
│   └── main.jsx                 # Entry point
├── index.html                   # HTML template
├── package.json                 # Dependencies
├── vite.config.js               # Vite configuration
└── README.md                    # Documentation
```

## 🎨 Features

- **Responsive Design**: Fully responsive for desktop, tablet, and mobile
- **Modern UI**: Industrial aesthetic with brick red (#b43c28) color scheme
- **Smooth Animations**: CSS animations for enhanced user experience
- **Product Showcase**: Complete product catalog with specifications
- **Logistics Table**: Detailed shipping and logistics information
- **Contact Form**: Functional contact form with validation
- **Google Maps Integration**: Interactive map showing company location

## 🛠️ Technologies

- **React 18.3**: Modern React with functional components
- **Vite**: Fast build tool and development server
- **CSS Modules**: Component-scoped styling
- **Google Fonts**: Oswald and Work Sans typography
- **Google Maps**: Embedded map integration

## 📦 Products

The website showcases 6 product types:

1. Brique 8 trous (10×20×30 cm)
2. Brique 12 trous (15×20×30 cm)
3. Brique 16 trous (20×20×30 cm)
4. Brique 12 trous (15×20×40 cm)
5. Brique 12 trous (15×20×45 cm)
6. Hourdis 19 trous (16×20×51 cm)

Each product includes:
- Dimensions
- Weight
- Pieces per palette
- Palettes per semi-trailer
- Total pieces per semi-trailer
- Semi-trailer total weight

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Import project in Vercel
3. Deploy with default Vite settings

### Netlify

1. Push your code to GitHub
2. New site from Git in Netlify
3. Build command: `npm run build`
4. Publish directory: `dist`

### Traditional Hosting

1. Run `npm run build`
2. Upload the `dist` folder contents to your web server
3. Configure server to serve `index.html` for all routes

## 📧 Contact Configuration

To enable the contact form to actually send emails, you'll need to:

1. Integrate with an email service (e.g., EmailJS, Formspree, SendGrid)
2. Update the `handleSubmit` function in `Contact.jsx`
3. Add your API keys to environment variables

Example with EmailJS:
```javascript
// Install: npm install @emailjs/browser
import emailjs from '@emailjs/browser';

emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', formData)
  .then(() => setFormStatus('success'))
  .catch(() => setFormStatus('error'));
```

## 🗺️ Map Configuration

The Google Maps embed currently uses placeholder coordinates. To update:

1. Get accurate coordinates for Dar Arous, Branis, Biskra
2. Update `coordinates` in `/src/data/products.js`
3. Optionally add Google Maps API key for enhanced features

## 🎨 Customization

### Colors

Main brand colors are defined in CSS files. To change:
- Primary red: `#b43c28`
- Accent red: `#d94a2e`
- Dark background: `#0a0a0a` and `#141414`

Search for these hex codes across CSS files to update.

### Typography

Fonts can be changed by updating the Google Fonts import in CSS files:
- Display font: Oswald
- Body font: Work Sans

### Content

Update company information in `/src/data/products.js`:
- Company details
- Product specifications
- Contact information

## 📄 License

This website is proprietary software developed for SPA Briqueterie Babahoum.

## 🤝 Support

For technical support or questions, contact the development team.

---

Built with ❤️ for SPA Briqueterie Babahoum
