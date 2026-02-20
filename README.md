# Ballisos - Medieval Fantasy Game Studio Website

A modern, responsive website for Ballisos, a volunteer game development studio creating medieval fantasy games.

## 🚀 Features

- **Multi-language Support**: English, French, Spanish, German, Italian, Portuguese
- **Dark/Light Mode Toggle**: Accessible theme switching
- **Dyslexic-Friendly Mode**: Improved readability for users with dyslexia
- **Admin Panel**: Content management system for easy updates
- **Contact Forms**: Newsletter signup, contact form, and join application form
- **Responsive Design**: Mobile-first approach with smooth animations
- **Security**: HTTPS, security headers, form validation, and rate limiting
- **SEO Optimized**: Meta tags, sitemap, robots.txt, and Google Analytics ready

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and accessibility
- **CSS3**: Custom properties, animations, and responsive design
- **Vanilla JavaScript**: No frameworks, lightweight and fast
- **EmailJS**: Secure form handling
- **Google Sheets API**: Newsletter data collection
- **OpenDyslexic Font**: Dyslexic-friendly typography

## 🚀 Hosting Options (Free & Secure)

### Recommended: Netlify (Most Secure & Feature-Rich)

1. **Sign up** at [netlify.com](https://netlify.com)
2. **Connect your Git repository** (GitHub, GitLab, or Bitbucket)
3. **Deploy**: Netlify automatically provides:
   - Free SSL certificate (HTTPS)
   - Global CDN
   - Custom domain support
   - Form handling
   - Security headers

**Cost**: Free for personal use, $19/month for Pro

### Alternative: GitHub Pages (Completely Free)

1. **Create a GitHub repository** named `yourusername.github.io`
2. **Push your code** to the repository
3. **Enable GitHub Pages** in repository settings
4. **Custom domain**: Add your domain in settings

**Cost**: Completely free

### Alternative: Vercel (Developer-Friendly)

1. **Sign up** at [vercel.com](https://vercel.com)
2. **Import your Git repository**
3. **Deploy**: Automatic HTTPS and CDN

**Cost**: Free hobby plan available

## 🔧 Setup Instructions

### 1. Clone or Download
```bash
git clone https://github.com/yourusername/ballisos-website.git
cd ballisos-website
```

### 2. Configure EmailJS (For Forms)

1. **Sign up** at [emailjs.com](https://emailjs.com)
2. **Create services** for Gmail or your email provider
3. **Create email templates**:
   - Newsletter template
   - Contact form template
   - Join application template
4. **Update service IDs** in `script.js`:
   ```javascript
   // Replace these with your EmailJS credentials
   emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams);
   ```

### 3. Configure Google Sheets (For Newsletter)

1. **Create a Google Sheet** with columns: Email, Name, Preorder, Timestamp
2. **Set up Google Apps Script**:
   ```javascript
   function doPost(e) {
     const sheet = SpreadsheetApp.getActiveSheet();
     const data = JSON.parse(e.postData.contents);
     sheet.appendRow([data.email, data.name, data.preorder, data.timestamp]);
     return ContentService.createTextOutput('Success');
   }
   ```
3. **Deploy as web app** and update the URL in `script.js`

### 4. Set Up Analytics

1. **Sign up** for Google Analytics 4
2. **Get your Measurement ID** (GA-XXXXXXXXXX)
3. **Replace** `GA_MEASUREMENT_ID` in `index.html`

### 5. Custom Domain (Optional)

- **Netlify**: Add domain in site settings
- **GitHub Pages**: Add CNAME file with your domain
- **Vercel**: Add domain in project settings

## 🔒 Security Features

- **HTTPS**: Automatic SSL certificates
- **Security Headers**: CSP, X-Frame-Options, XSS protection
- **Form Validation**: Input sanitization and validation
- **Rate Limiting**: Prevents spam submissions
- **Content Security Policy**: Restricts external resources

## 📱 Admin Panel

Access the admin panel by clicking the settings icon (⚙️) and entering the password.

**Default password**: `I am a c@t`

**Features**:
- Edit text content directly on the page
- Manage projects and team members
- Update game images
- Save changes to localStorage

## 🌐 Multi-Language Setup

The website supports 6 languages. To add more languages:

1. **Add translations** to `translations.js`
2. **Update the language selector** in `index.html`
3. **Test translations** thoroughly

## 🎨 Customization

### Colors
Edit CSS custom properties in `styles.css`:
```css
:root {
    --primary-color: #d4af37;    /* Gold */
    --accent-fire: #ff6b35;     /* Orange/Red */
    --dark-bg: #1a1a1a;         /* Dark backgrounds */
    --text-light: #f5f5f5;      /* Light text */
}
```

### Fonts
The website uses Google Fonts. To change fonts, update the link in `index.html` and CSS references.

### Animations
All animations are CSS-based for optimal performance. Adjust timing and effects in `styles.css`.

## 🚀 Deployment Checklist

- [ ] Domain purchased and configured
- [ ] EmailJS services set up
- [ ] Google Sheets API configured
- [ ] Google Analytics ID added
- [ ] Admin password changed
- [ ] All forms tested
- [ ] Images optimized
- [ ] Meta tags updated
- [ ] HTTPS enabled
- [ ] Security headers active

## 📊 Performance Optimization

The website is optimized for:
- **Fast loading**: Minified CSS/JS, optimized images
- **SEO**: Meta tags, sitemap, structured data
- **Accessibility**: ARIA labels, keyboard navigation, dyslexic font
- **Mobile**: Responsive design, touch-friendly
- **Security**: HTTPS, CSP, form validation

## 🐛 Troubleshooting

### Forms not working
- Check EmailJS credentials
- Verify Google Sheets API URL
- Check browser console for errors

### Styling issues
- Clear browser cache
- Check CSS custom properties
- Test on different browsers

### Admin panel not accessible
- Check password in `script.js`
- Clear localStorage if needed

## 📝 License

This project is created by Ballisos Studio. Feel free to use as inspiration for your own projects.

## 🤝 Contributing

We welcome contributions! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For questions or support:
- Email: ballisos.contact@gmail.com
- Discord: [Join our community](https://discord.gg/FYbYK4nK7p)
- Instagram: [@ballisos_official](https://www.instagram.com/ballisos_official/)

---

**Made with ❤️ by the Ballisos volunteer team**