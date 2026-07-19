# CraveX – Premium Glassmorphism Food Ordering Website

An original, premium, and fully responsive frontend Food Ordering Web Application inspired by modern UI designs from Dribbble and Behance. Built entirely using standard HTML5, CSS3, and modern JavaScript (ES6) as a portfolio submission for the **IBM PBEL Virtual Internship**.

## Live Design Features

- **Theme**: Premium Dark mode with beautiful orange accent details.
- **Glassmorphism**: Backdrop blurs (`backdrop-filter`), translucent cards (`rgba` backgrounds), glowing borders, soft shadows, and card floating animations.
- **Interactions**: Click ripple effects, custom smooth scrollbar, back-to-top button, image zoom on card hover, and smooth sliding menu panels.
- **Animations**: Skeleton loading placeholder displays, Intersection Observer scroll reveals, running counters, SVG-drawn checkmarks, and confetti canvas rendering on checkout.
- **Page Transitions**: Page loader spinners with fade-out animations.

## Page Descriptions

1. **Home (`index.html`)**: Sticky glass navbar, animated hero banners, category quick links, active promo/discount offer banners, running stats counters, customer reviews, and newsletter form.
2. **Menu (`menu.html`)**: Interactive food directory displaying 30+ items. Search engine, categories filter chips, price sliders, sorting (by price, rating, calories, and delivery speed), and a premium detail modal for food customizations.
3. **Restaurants (`restaurants.html`)**: Showcase of 10 kitchen partners with rating, preparation times, distance, cuisines, active offers, and direct menu-filter shortcuts.
4. **Cart (`cart.html`)**: Complete shopping cart manager showing image, subtotal calculations, 18% GST tax breakdown, free delivery thresholds, promo coupons, and local storage state persistence.
5. **Checkout (`checkout.html`)**: Safe billing details form inputs with validations, payment methods selection (Credit/Debit Card, UPI ID, Cash), order summaries, and confetti success animations.
6. **About (`about.html`)**: Narrative of the brand, mission, core values, and chef profiles.
7. **Contact (`contact.html`)**: support form, office addresses, hotlines, and dark-styled Google Maps frame.

## Folder Directory Structure

```text
CraveX/
│
├── index.html
├── menu.html
├── restaurants.html
├── cart.html
├── checkout.html
├── contact.html
├── about.html
├── README.md
│
├── css/
│   ├── style.css
│   ├── responsive.css
│   ├── animations.css
│   ├── navbar.css
│   ├── footer.css
│   └── variables.css
│
├── js/
│   ├── app.js
│   ├── data.js
│   ├── menu.js
│   ├── cart.js
│   ├── checkout.js
│   ├── search.js
│   ├── wishlist.js
│   ├── animations.js
│   └── theme.js
│   └── utils.js
│
└── images/
    ├── hero/
    ├── foods/
    ├── restaurants/
    ├── categories/
    ├── offers/
    └── icons/
```

## Setup Instructions

Simply open `index.html` in any modern web browser to run the application. No backend or package installation is required.

To run locally with a live-reloading server:
```bash
# Using Python
python -m http.server 8000

# Or using Node.js (npx)
npx browser-sync start --server --files "*.html, css/*.css, js/*.js"
```
