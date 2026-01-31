# 🎨 Premium Developer Portfolio - Harshal Jadhav

## 🔥 Features

- **Cinematic Hero Section** with animated profile photo and gradient borders
- **Dark/Light Mode** with smooth transitions
- **Framer Motion Animations** for smooth, professional transitions
- **3D Hover Effects** on project cards
- **Glassmorphism UI** with backdrop blur effects
- **Animated Progress Bars** for skills
- **Responsive Design** - Mobile, Tablet, Desktop
- **Premium Typography** using Inter font family
- **Scroll-based Animations** with staggered reveals
- **Animated Background Blobs** for depth

## 📸 Profile Photo Setup

**IMPORTANT**: Replace the placeholder profile photo with your actual photo!

### Where to Update:

File: `/app/frontend/src/components/HeroPremium.jsx`

**Current placeholder:**
```jsx
<img
  src="https://ui-avatars.com/api/?name=Harshal+Jadhav&size=400&background=0ea5e9&color=fff&bold=true&format=svg"
  alt="Harshal Jadhav"
  className="w-full h-full object-cover"
/>
```

**Replace with your photo:**

1. **Option 1: Add photo to public folder**
   ```jsx
   <img
     src="/profile.jpg"
     alt="Harshal Jadhav"
     className="w-full h-full object-cover"
   />
   ```
   Then place your photo at `/app/frontend/public/profile.jpg`

2. **Option 2: Use hosted image URL**
   ```jsx
   <img
     src="https://your-image-hosting-service.com/your-photo.jpg"
     alt="Harshal Jadhav"
     className="w-full h-full object-cover"
   />
   ```

### Photo Requirements:

- **Format**: JPG, PNG, or WebP
- **Size**: Minimum 400x400px (square)
- **Quality**: High resolution for crisp display
- **Background**: Professional background or neutral
- **Style**: Professional headshot or full portrait

## 🚀 Technologies Used

- React 19
- Framer Motion 12
- Tailwind CSS 3
- Lucide React Icons
- React Intersection Observer
- Shadcn/ui Components

## 📦 Installation

```bash
cd /app/frontend
yarn install
yarn start
```

## 🎨 Customization Guide

### Update Personal Information

Edit `/app/frontend/src/mock.js`:

```javascript
export const personalInfo = {
  name: "Your Name",
  title: "Your Title",
  email: "your.email@example.com",
  // ... update all fields
};
```

### Change Color Scheme

Primary colors used:
- Cyan: `#06b6d4`
- Blue: `#2563eb`
- Purple: `#8b5cf6`

Update in `/app/frontend/tailwind.config.js` or component files.

### Add/Remove Sections

Edit `/app/frontend/src/App.js` and comment out or add components:

```jsx
function App() {
  return (
    <ThemeProvider>
      <div className="App">
        <Navbar />
        <HeroPremium />
        {/* Add or remove sections here */}
      </div>
    </ThemeProvider>
  );
}
```

## 📱 Responsive Breakpoints

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

## 🎯 Performance Tips

1. Optimize images before uploading
2. Use WebP format for better compression
3. Enable lazy loading for images
4. Minimize animations on mobile devices

## 🌐 Deployment

The portfolio is configured for production deployment. The app is already running and accessible.

## 📝 Future Enhancements

- [ ] Add blog section
- [ ] Integrate with GitHub API for real-time stats
- [ ] Add contact form backend
- [ ] Implement analytics
- [ ] Add more project case studies

## 🤝 Support

For questions or issues, refer to the documentation or contact the development team.

---

**Made with 💙 using React and Framer Motion**