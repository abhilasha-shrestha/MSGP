# MSGP Waste Management Platform

A modern, responsive web application for the **Municipal Solid Waste Generation Platform (MSGP)** built with React, TypeScript, and Vite.

## 🌱 About

The MSGP Platform is a comprehensive waste management system designed to streamline waste collection, registration, and monitoring processes. It provides role-based access for different stakeholders in the waste management ecosystem.

## ✨ Features

### 🏠 **Role Selection Dashboard**
- **Bulk Waste Generator**: Register and manage waste collection efficiently
- **MSGP Admin**: Approve registrations and generate reports
- **Monitoring Body (BSWML)**: Access analytical insights and reports  
- **Driver/Staff**: Track and update collection activities

### 🔐 **Admin Portal**
- Secure login system with email/mobile validation
- Comprehensive admin dashboard with overview metrics
- Real-time tracking of:
  - Total BWGs registered
  - Pending approvals
  - Daily collections
  - Payment receipts

### 📊 **Dashboard Features**
- **Registrations Management**: Handle new registrations and approvals
- **Collection Logs**: Track and monitor waste collection activities
- **Payments**: Manage payment processing and records
- **Reports**: Generate analytical reports and insights
- **Settings**: System configuration and user management

## 🛠️ Tech Stack

### **Frontend**
- **React 19.1.1** - Modern UI library with latest features
- **TypeScript 5.8.3** - Type-safe development
- **React Router DOM 7.9.1** - Client-side routing
- **Vite** - Fast build tool and development server

### **Styling & Icons**
- **CSS Modules** - Locally scoped styling
- **FontAwesome** - Professional icons for UI elements
- **Custom SVG Icons** - Tailored dashboard iconography

### **Development Tools**
- **ESLint** - Code linting and quality assurance
- **TypeScript ESLint** - TypeScript-specific linting rules
- **Vite Plugin React** - Hot module replacement (HMR)

## 🚀 Getting Started

### **Prerequisites**
- Node.js (v18 or higher)
- npm or yarn package manager

### **Installation**

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "react project"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   ```
   http://localhost:5173
   ```

## 📜 Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server with HMR |
| `npm run build` | Build production bundle |
| `npm run lint` | Run ESLint for code quality checks |
| `npm run preview` | Preview production build locally |

## 🗂️ Project Structure

```
src/
├── assets/                 # Static assets (images, icons)
│   ├── admin.svg
│   ├── leaf.svg
│   ├── monitor.svg
│   ├── truck.svg
│   └── react.svg
├── components/             # React components
│   ├── AdminDashboard.tsx     # Admin dashboard with metrics
│   ├── AdminDashboard.module.css
│   ├── LandingPage.tsx        # Admin login page
│   ├── LandingPage.module.css
│   ├── RoleSelection.tsx      # Main role selection page
│   ├── RoleSelection.module.css
│   ├── CollectionLogs.tsx     # Collection management
│   ├── Payments.tsx           # Payment processing
│   ├── Registrations.tsx     # User registrations
│   ├── Reports.tsx            # Analytics and reports
│   └── Settings.tsx           # System settings
├── App.css                 # Global styles
├── App.tsx                 # Root component
├── index.css              # Base styles
└── main.tsx               # Application entry point
```

## 🎨 Design Features

### **Responsive Design**
- Mobile-first approach
- Flexible grid layouts
- Adaptive navigation

### **Modern UI/UX**
- Clean, professional interface
- Consistent color scheme with green eco-friendly theme
- Intuitive navigation with role-based access
- Smooth transitions and hover effects

### **Accessibility**
- Semantic HTML structure
- Proper ARIA labels
- Keyboard navigation support
- High contrast ratios

## 🔄 User Flow

```
1. Homepage (Role Selection)
   ↓
2. Select "MSGP Admin"
   ↓
3. Admin Login Page
   ↓
4. Enter credentials
   ↓
5. Admin Dashboard
   ↓
6. Navigate to features:
   - Registrations
   - Collection Logs
   - Payments
   - Reports
   - Settings
```

## 🌐 Routes

| Route | Component | Description |
|-------|-----------|-------------|
| `/` | RoleSelection | Landing page with role options |
| `/admin-login` | LandingPage | Admin authentication |
| `/admin` | AdminDashboard | Main admin dashboard |
| `/registrations` | Registrations | Manage user registrations |
| `/collection-logs` | CollectionLogs | Track collections |
| `/payments` | Payments | Payment management |
| `/reports` | Reports | Analytics and insights |
| `/settings` | Settings | System configuration |

## 📦 Dependencies

### **Production Dependencies**
```json
{
  "@fortawesome/free-solid-svg-icons": "^7.0.1",
  "@fortawesome/react-fontawesome": "^3.0.2",
  "react": "^19.1.1",
  "react-dom": "^19.1.1",
  "react-router-dom": "^7.9.1"
}
```

### **Development Dependencies**
- ESLint configuration for React and TypeScript
- Type definitions for React and React DOM
- Vite with React plugin for fast development

## 🔧 Configuration

### **TypeScript**
- Strict type checking enabled
- Modern ES modules support
- React JSX transformation

### **ESLint**
- React hooks rules
- TypeScript integration
- Code quality enforcement

### **Vite**
- Fast HMR for development
- Optimized production builds
- Modern browser targeting

## 🚀 Deployment

### **Build for Production**
```bash
npm run build
```

### **Preview Production Build**
```bash
npm run preview
```

The build output will be in the `dist/` directory, ready for deployment to any static hosting service.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is part of the Municipal Solid Waste Generation Platform initiative.

## 🛠️ Development

### **Code Style**
- Use TypeScript for type safety
- Follow React best practices
- Use CSS Modules for styling
- Maintain component modularity

### **File Naming**
- Components: `PascalCase.tsx`
- Styles: `PascalCase.module.css`
- Utilities: `camelCase.ts`

---

**Made with 🌱 for a cleaner, more sustainable future**
