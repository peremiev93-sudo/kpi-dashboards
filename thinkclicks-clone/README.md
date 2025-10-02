# ThinkClicks - Digital Marketing Agency Website Clone

A modern, responsive React application that clones a digital marketing agency website with a comprehensive administration panel.

## 🚀 Features

### Public Website
- **Modern Design**: Clean, professional design with smooth animations
- **Responsive Layout**: Fully responsive across all devices
- **Service Pages**: Comprehensive service offerings with detailed descriptions
- **Contact Forms**: Interactive contact forms with validation
- **SEO Optimized**: Built with SEO best practices in mind

### Admin Panel
- **Dashboard**: Overview of key metrics and recent activity
- **Content Management**: Create, edit, and manage website content
- **User Management**: Manage user accounts, roles, and permissions
- **Analytics**: Track website performance and user engagement
- **Authentication**: Secure login system for admin access

## 🛠️ Tech Stack

- **Frontend**: React 18 + Vite
- **Routing**: React Router DOM
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **UI Components**: Headless UI

## 📦 Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd thinkclicks-clone
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to `http://localhost:3000`

## 🏗️ Project Structure

```
src/
├── components/          # Reusable UI components
│   ├── Header.jsx      # Navigation header
│   ├── Footer.jsx      # Site footer
│   └── Layout.jsx      # Main layout wrapper
├── pages/              # Public website pages
│   ├── Home.jsx        # Homepage with hero and services
│   ├── Services.jsx    # Services listing page
│   ├── About.jsx       # About us page
│   └── Contact.jsx     # Contact form page
├── admin/              # Admin panel components
│   ├── AdminLayout.jsx # Admin layout wrapper
│   ├── Login.jsx       # Admin login page
│   ├── Dashboard.jsx   # Admin dashboard
│   ├── Content.jsx     # Content management
│   └── Users.jsx       # User management
├── hooks/              # Custom React hooks
├── utils/              # Utility functions
└── assets/             # Static assets
```

## 🎨 Design Features

- **Color Scheme**: Professional blue and gray palette
- **Typography**: Inter font family for modern readability
- **Components**: Reusable card components and buttons
- **Animations**: Smooth hover effects and transitions
- **Icons**: Consistent icon usage throughout the application

## 🔐 Admin Panel Access

To access the admin panel:

1. Navigate to `/admin/login`
2. Enter any username and password (demo mode)
3. Access the admin dashboard at `/admin`

### Admin Features:
- **Dashboard**: Key metrics, recent activity, and quick actions
- **Content Management**: CRUD operations for blog posts and pages
- **User Management**: Manage user accounts and roles
- **Analytics**: View website performance metrics

## 📱 Responsive Design

The application is fully responsive and optimized for:
- Desktop (1024px+)
- Tablet (768px - 1023px)
- Mobile (320px - 767px)

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Preview Production Build
```bash
npm run preview
```

The build files will be generated in the `dist/` directory.

## 🔧 Customization

### Colors
Update the color scheme in `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: {
        // Your primary color palette
      },
      secondary: {
        // Your secondary color palette
      }
    }
  }
}
```

### Content
- Update service offerings in `src/pages/Services.jsx`
- Modify team information in `src/pages/About.jsx`
- Customize contact information in `src/components/Footer.jsx`

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For support and questions, please open an issue in the GitHub repository.

---

Built with ❤️ using React and Tailwind CSS