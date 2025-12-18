# StyleSphere 👗✨

A personalized fashion recommendation platform that helps users discover styling ideas tailored to their body shape. StyleSphere combines body shape analysis with curated fashion suggestions to empower users to express their unique style confidently.

![StyleSphere](frontend/images/logo.png)

## 🌟 Features

### Core Features
- **Body Shape Calculator**: Interactive quiz to determine user body shape (Hourglass, Pear, Inverted Triangle, Rectangle, Apple)
- **Style Showcase**: Curated gallery of styling inspiration for each body shape
- **Personality Quiz**: Discover personal style preferences and fashion personality
- **Learning Hub**: Educational resources about body shapes and styling tips
- **Recommendations Engine**: AI-powered outfit suggestions based on body shape and preferences
- **Wardrobe Manager**: Organize and manage your personal wardrobe
- **Retailer Directory**: Find fashion retailers and brands aligned with your style
- **User Dashboard**: Personalized hub to track progress and saved recommendations

### User Features
- User authentication and secure login
- Profile customization
- Saved favorites and recommendations
- Newsletter subscription
- Contact and support system

## 📋 Tech Stack

### Frontend
- **HTML5** - Semantic markup
- **CSS3** - Responsive design with modern styling
- **JavaScript (ES6+)** - Dynamic interactions and calculations
- **Font Awesome** - Icon library

### Backend
- **PHP** - Server-side logic and API endpoints
- **MySQL** - Database management
- **RESTful API** - Clean data communication

### Tools & Libraries
- Responsive design for mobile and desktop
- LocalStorage for client-side data persistence
- Modal components for user interactions

## 📁 Project Structure

```
stylesphere/
├── frontend/
│   ├── pages/               # HTML pages
│   │   ├── index.html
│   │   ├── body_calculator.html
│   │   ├── style_showcase.html
│   │   ├── personality_quiz.html
│   │   ├── recommendations.html
│   │   ├── learning_hub.html
│   │   ├── contact.html
│   │   ├── login.html
│   │   ├── signup.html
│   │   ├── dashboard.html
│   │   ├── wardrobe_manager.html
│   │   └── user-dashboard.html
│   ├── css/                 # Stylesheets
│   │   ├── style.css
│   │   ├── showcase.css
│   │   ├── auth.css
│   │   ├── dashboard.css
│   │   ├── mobile.css
│   │   └── [other styles]
│   ├── js/                  # JavaScript files
│   │   ├── api-client.js
│   │   ├── calculator.js
│   │   ├── showcase.js
│   │   ├── quiz.js
│   │   ├── recommendations.js
│   │   └── [other scripts]
│   ├── images/              # Asset images
│   └── docs/                # Documentation
├── backend/
│   ├── api/                 # API endpoints
│   │   ├── login.php
│   │   ├── register.php
│   │   ├── profile.php
│   │   ├── body-shapes-styles.php
│   │   ├── gallery.php
│   │   ├── contact.php
│   │   ├── newsletter.php
│   │   └── retailers.php
│   ├── config.php           # Database configuration
│   ├── db_config.php        # DB connection settings
│   ├── StyleSphereDB.php    # Database class
│   └── register.php         # Registration handler
├── database/
│   └── stylesphere_complete.sql  # Database schema
├── admin/
│   └── dashboard.php        # Admin panel
├── index.php                # Entry point
└── UPLOAD-CHECKLIST.md      # Deployment checklist
```

## 🚀 Getting Started

### Prerequisites
- PHP 7.4+
- MySQL 5.7+
- Web server (Apache, Nginx, or similar)
- Modern web browser

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/amaesinam/StyleSphere.git
   cd StyleSphere
   ```

2. **Setup Database**
   - Import the database schema:
     ```bash
     mysql -u root -p < database/stylesphere_complete.sql
     ```
   - Or import via phpMyAdmin

3. **Configure Database**
   - Update `backend/config.php` with your database credentials:
     ```php
     define('DB_HOST', 'localhost');
     define('DB_USER', 'your_user');
     define('DB_PASS', 'your_password');
     define('DB_NAME', 'stylesphere');
     ```

4. **Configure Web Server**
   - Ensure the `stylesphere/` directory is in your web root
   - Set appropriate file permissions:
     ```bash
     chmod -R 755 stylesphere/
     chmod -R 777 stylesphere/uploads/ (if applicable)
     ```

5. **Access the Application**
   - Navigate to `http://your-domain.com/stylesphere/`
   - Or `http://localhost/stylesphere/` for local development

## 📖 Usage

### For Users

1. **Complete Body Shape Calculator**
   - Answer questions about body measurements
   - Get your body shape classification
   - Results are saved to browser storage

2. **View Style Showcase**
   - Browse curated outfit inspiration for your body shape
   - See styling tips specific to your shape
   - Use auto-play carousel or manual navigation

3. **Take Personality Quiz**
   - Discover your fashion personality type
   - Get personalized recommendations
   - Save results to profile

4. **Explore Recommendations**
   - View outfit suggestions matching your body shape
   - Find compatible retailers and brands
   - Save favorite looks

5. **Manage Your Wardrobe**
   - Add items to your personal wardrobe
   - Organize by category, color, or occasion
   - Get outfit combination suggestions

### For Developers

#### API Endpoints

**Authentication**
- `POST /backend/api/login.php` - User login
- `POST /backend/api/register.php` - User registration

**User Profile**
- `GET /backend/api/profile.php` - Get user profile
- `POST /backend/api/profile.php` - Update profile

**Content**
- `GET /backend/api/body-shapes-styles.php` - Get styles by body shape
- `GET /backend/api/gallery.php` - Get image gallery
- `GET /backend/api/retailers.php` - Get retailer list

**Communications**
- `POST /backend/api/contact.php` - Submit contact form
- `POST /backend/api/newsletter.php` - Subscribe to newsletter

#### JavaScript Functions

**Body Calculator (`frontend/js/calculator.js`)**
```javascript
calculateBodyShape(measurements) // Determine body shape
saveResults(shape, data)         // Save to localStorage
```

**Showcase (`frontend/js/showcase.js`)**
```javascript
initializeShowcase()    // Initialize carousel
buildCarousel()        // Build image carousel
nextSlide()           // Navigate to next slide
prevSlide()           // Navigate to previous slide
```

**API Client (`frontend/js/api-client.js`)**
```javascript
apiCall(endpoint, method, data)  // Make API requests
```

## 🎨 Styling & Customization

### Body Shapes Supported
- **Hourglass**: Balanced curves with defined waist
- **Pear**: Wider hips, narrower shoulders
- **Inverted Triangle**: Broader shoulders, narrower hips
- **Rectangle**: Balanced proportions, straight silhouette
- **Apple**: Curvy torso, defined legs

### Customizing Recommendations
Edit styling tips in:
- `frontend/js/showcase.js` - Showcase styling tips
- `frontend/js/recommendations.js` - Outfit recommendations
- Database tables for persistent data

## 🔒 Security Features

- Secure password hashing (bcrypt)
- SQL injection prevention (prepared statements)
- CSRF protection
- Input validation and sanitization
- Session management
- User authentication required for sensitive actions

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints for tablets and desktops
- Touch-friendly navigation
- Optimized for all screen sizes
- Mobile menu component

## 🐛 Known Issues & Limitations

- Images require relative path resolution on web server
- Database must be properly initialized before use
- Admin panel requires additional authentication setup

## 🚀 Deployment

### Production Checklist
1. Update `backend/config.production.php` with production database credentials
2. Set appropriate file permissions
3. Enable HTTPS/SSL
4. Configure security headers
5. Set up database backups
6. Configure email settings for notifications
7. Review UPLOAD-CHECKLIST.md for complete deployment guide

### Deploying to Server
```bash
# Using WinSCP or similar
- Upload stylesphere/ directory to web root
- Update backend/config.php with server credentials
- Import database schema
- Set proper file permissions
```

## 📊 Database Schema

Key tables:
- `users` - User accounts and authentication
- `body_shapes` - Body shape definitions
- `recommendations` - Styling recommendations
- `favorites` - User saved items
- `wardrobe_items` - User wardrobe management
- `contact_submissions` - Contact form submissions
- `newsletter_subscribers` - Email subscribers

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License - see LICENSE file for details.

## 💬 Support

For support, email: support@stylesphere.com

Or submit issues through:
- GitHub Issues: https://github.com/amaesinam/StyleSphere/issues
- Contact form: Available on application

## 👥 Team

**StyleSphere** was created with ❤️ to help everyone find their perfect style.

- **Developer**: Victoria
- **Project**: Fashion Recommendation Platform
- **Repository**: https://github.com/amaesinam/StyleSphere

## 🙏 Acknowledgments

- Font Awesome for icons
- Bootstrap inspiration for responsive design
- Fashion industry consultants for styling tips
- Our community for feedback and support

## 📈 Roadmap

### Upcoming Features
- [ ] AI-powered outfit suggestions using machine learning
- [ ] Social sharing and community features
- [ ] AR try-on capability
- [ ] Integration with e-commerce platforms
- [ ] Advanced analytics dashboard
- [ ] Mobile app (iOS/Android)
- [ ] Real-time style recommendations
- [ ] Video tutorials and styling guides

---

**Made with 💖 for fashion lovers everywhere**

Last Updated: December 2025
