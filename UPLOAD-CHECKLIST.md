# UPLOAD AND SETUP CHECKLIST

## ✅ What to Upload

Upload the ENTIRE `stylesphere` folder to `/public_html/`

After upload, your server should have:
```
/public_html/
  └── stylesphere/
      ├── admin/
      ├── backend/
      │   ├── api/
      │   │   ├── login.php ← MUST BE HERE!
      │   │   ├── register.php
      │   │   ├── contact.php
      │   │   └── ... (other API files)
      │   ├── config.php
      │   └── ... (other backend files)
      ├── database/
      │   └── stylesphere_complete.sql
      └── frontend/
          ├── pages/
          ├── css/
          ├── js/
          └── images/
              └── body_shape _types/ ← Body shape images here!
```

## 🔍 Verify Upload in WinSCP

After uploading, check in WinSCP server panel (right side):

1. Navigate to: `/public_html/stylesphere/backend/api/`
2. Verify `login.php` exists
3. Navigate to: `/public_html/stylesphere/frontend/images/`
4. Verify all image files are there

## 🗄️ Database Setup

1. Go to: http://169.239.251.102:341/phpmyadmin
2. Login with your MySQL credentials
3. Create new database: `stylesphere`
4. Click "Import"
5. Upload: `/public_html/stylesphere/database/stylesphere_complete.sql`
6. Click "Go"

## ⚙️ Configure Backend

Edit `/public_html/stylesphere/backend/config.php`:

```php
<?php
define('DB_HOST', 'localhost');
define('DB_NAME', 'stylesphere');
define('DB_USER', 'victoria.nyonator'); // Your MySQL username
define('DB_PASS', 'your_mysql_password'); // Your MySQL password
?>
```

## 🧪 Test After Upload

1. **Homepage**: http://169.239.251.102:341/~victoria.nyonator/stylesphere/frontend/pages/index.html
2. **Images**: Should all show up (logo, backgrounds, etc.)
3. **Login**: http://169.239.251.102:341/~victoria.nyonator/stylesphere/frontend/pages/login.html
4. **API Test**: http://169.239.251.102:341/~victoria.nyonator/stylesphere/backend/api/login.php
   - Should NOT show 404
   - Should show JSON error or require POST data

## 🚨 Common Issues

### Images Not Showing
- Check: `/public_html/stylesphere/frontend/images/` has all files
- Check: `body_shape _types` folder is inside `images/`

### 404 on login.php
- Check: `/public_html/stylesphere/backend/api/login.php` exists
- Check: File permissions are 644 or 755
- Check: Path is exactly `stylesphere/backend/api/login.php`

### Database Connection Failed
- Import SQL file in phpMyAdmin
- Update `backend/config.php` with correct MySQL password
- MySQL username is usually same as your FTP username

## 📝 File Permissions

Set these permissions in WinSCP (right-click → Properties):
- Folders: 755
- PHP files: 644
- HTML files: 644

## ✨ Ready!

After completing all steps:
- Images will show
- Login will work
- Users can register
- Database stores data
