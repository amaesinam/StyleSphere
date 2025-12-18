# StyleSphere - Fashion Recommendation Platform 💕

A cute and modern web application helping girls find their perfect style based on body shape and personality.

## 📁 Project Structure

```
stylesphere/
├── admin/              # Admin dashboard
├── backend/            # PHP backend & API endpoints
├── database/           # SQL database files
└── frontend/           # User interface
    ├── pages/          # All HTML pages
    ├── css/            # Stylesheets
    ├── js/             # JavaScript files
    ├── images/         # All images and graphics
    └── docs/           # Documentation
```

## 🌐 Server Deployment

Upload the entire `stylesphere` folder to your server's `/public_html/` directory.

**Access URLs:**
- Homepage: `http://your-server.com/stylesphere/frontend/pages/index.html`
- Login: `http://your-server.com/stylesphere/frontend/pages/login.html`
- Sign Up: `http://your-server.com/stylesphere/frontend/pages/signup.html`

## 🎯 Features

### For Users:
- **Body Shape Calculator** - Find your body type (Hourglass, Pear, Apple, Rectangle, etc.)
- **Personality Quiz** - Discover your style personality (Bold, Glam, Minimal, Boho, etc.)
- **Style Recommendations** - Get personalized outfit suggestions
- **Wardrobe Manager** - Organize your clothes digitally
- **Style Showcase** - Browse fashion inspiration
- **User Dashboard** - Track your style journey

### Design:
- 💖 Cute, girly aesthetic with pastel gradients
- ✨ Modern glassmorphism effects
- 📱 Fully responsive mobile design
- 🎨 Beautiful animations and transitions

## 🔧 Database Setup

1. Access phpMyAdmin on your server
2. Create a new database named `stylesphere`
3. Import `/database/stylesphere_complete.sql`
4. Update `/backend/config.php` with your database credentials

## 📝 Configuration

Edit `/backend/config.php`:
```php
define('DB_HOST', 'localhost');
define('DB_NAME', 'stylesphere');
define('DB_USER', 'your_username');
define('DB_PASS', 'your_password');
```

## 🎨 Pages Overview

- `index.html` - Homepage with features
- `login.html` - User login
- `signup.html` - User registration
- `body_calculator.html` - Body shape calculator
- `personality_quiz.html` - Style personality quiz
- `recommendations.html` - Personalized recommendations
- `style_showcase.html` - Fashion gallery
- `user-dashboard.html` - User profile & settings
- `wardrobe_manager.html` - Digital wardrobe
- `contact.html` - Contact form
- `learning_hub.html` - Style tips & guides

## 🚀 Quick Start

1. Upload `stylesphere` folder to `/public_html/`
2. Set up database using SQL file
3. Configure backend database settings
4. Access your site!

## 💻 Technologies

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend**: PHP 7.4+
- **Database**: MySQL 5.7+
- **Server**: Apache/Nginx

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## 🎉 Credits

Developed with 💕 for girls who love fashion!

---

**Version**: 1.0  
**Last Updated**: December 2025
