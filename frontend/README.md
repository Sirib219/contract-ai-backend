# Contract AI - React Frontend

A professional, modern React frontend for intelligent contract analysis powered by AI.

## 🎯 Features

### Authentication
- **Login Page** - Secure email/password authentication
- **Register Page** - New user signup with validation
- **Protected Routes** - Automatic redirection for unauthenticated users
- **JWT Token Management** - Secure token storage and refresh

### Contract Management
- **Upload Page** - Drag-and-drop PDF upload
- **Contracts List** - Browse all uploaded contracts with filtering
- **Contract Details** - Detailed view with risk assessment
- **Dashboard** - Quick overview of contracts and recent activity
- **Search & Filter** - Find contracts by name or risk level

### Risk Analysis
- **Risk Scoring** - AI-powered risk assessment (0-100%)
- **Risk Categories** - 10 different risk categories
- **Risk Severity** - 5 levels (INFO, LOW, MEDIUM, HIGH, CRITICAL)
- **Recommendations** - Actionable mitigation strategies
- **Visual Indicators** - Color-coded badges and progress bars

### User Experience
- **Professional UI** - Modern, clean design with Tailwind CSS
- **Responsive Design** - Works on desktop, tablet, and mobile
- **Loading States** - Animated spinners during async operations
- **Error Handling** - Clear error messages and alerts
- **User Profile** - Manage account settings and change password

## 🛠️ Technology Stack

| Technology | Version | Purpose |
|-----------|---------|---------|
| React | 18.2 | UI framework |
| Vite | 5.0 | Build tool & dev server |
| Tailwind CSS | 3.3 | Utility-first CSS |
| Zustand | 4.4 | State management |
| Axios | 1.6 | HTTP client |
| React Router | 6.20 | Client-side routing |
| React Icons | 4.12 | Icon library |
| PostCSS | 8.4 | CSS processing |

## 📁 Project Structure

```
frontend/
├── src/
│   ├── pages/                    # Page components (8 pages)
│   │   ├── HomePage.jsx          # Public landing page
│   │   ├── LoginPage.jsx         # User login
│   │   ├── RegisterPage.jsx      # User registration
│   │   ├── DashboardPage.jsx     # User dashboard
│   │   ├── UploadPage.jsx        # Contract upload
│   │   ├── ContractsPage.jsx     # Contracts list
│   │   ├── ContractDetailsPage.jsx # Contract analysis
│   │   └── ProfilePage.jsx       # User profile
│   ├── components/               # Reusable components
│   │   ├── Layout.jsx            # Main layout wrapper
│   │   ├── Navigation.jsx        # Header/navigation bar
│   │   ├── Alert.jsx             # Alert messages
│   │   ├── LoadingSpinner.jsx    # Loading indicator
│   │   └── StatCards.jsx         # Stats & badges
│   ├── services/
│   │   └── api.js                # Axios API client
│   ├── stores/
│   │   └── authStore.js          # Zustand stores
│   ├── styles/
│   │   ├── global.css            # Global imports
│   │   └── index.css             # Tailwind + custom CSS
│   ├── hooks/                    # Custom React hooks
│   ├── App.jsx                   # Main app with routing
│   └── main.jsx                  # Vite entry point
├── index.html                    # HTML template
├── package.json                  # Dependencies
├── vite.config.js                # Vite configuration
├── tailwind.config.js            # Tailwind theme
├── postcss.config.js             # PostCSS config
├── .gitignore                    # Git ignore rules
├── SETUP.md                      # Installation guide
└── README.md                     # This file
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18.0.0 or higher
- npm 9.0.0 or higher
- Backend API running on `http://localhost:8000`

### Installation

1. **Install dependencies:**
   ```bash
   cd frontend
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Open in browser:**
   ```
   http://localhost:3000
   ```

### Build for Production

```bash
npm run build
npm run preview
```

## 🔐 Authentication Flow

1. **Register** → Create new account
2. **Login** → Receive JWT token
3. **Token Storage** → Stored in localStorage
4. **API Requests** → Token sent in Authorization header
5. **Token Refresh** → Automatic refresh on 401 response
6. **Logout** → Token cleared from localStorage

## 📡 API Integration

**Base URL:** `http://localhost:8000/api`

### Authentication Endpoints
- `POST /auth/register` - User registration
- `POST /auth/login` - User login
- `GET /auth/profile` - Get user profile
- `PUT /auth/profile` - Update user profile
- `POST /auth/password` - Change password

### Contract Endpoints
- `POST /contracts/upload` - Upload contract PDF
- `GET /contracts` - Get all contracts
- `GET /contracts/{id}` - Get contract details
- `POST /contracts/{id}/analyze` - Run analysis
- `GET /contracts/{id}/risks` - Get risk assessment
- `PUT /contracts/{id}` - Update contract
- `DELETE /contracts/{id}` - Delete contract

## 🎨 Customization

### Colors
Edit `tailwind.config.js`:
```javascript
colors: {
  primary: '#0ea5e9',    // Blue
  danger: '#ef4444',     // Red
  success: '#22c55e',    // Green
  warning: '#eab308',    // Yellow
}
```

### Styling
- Tailwind CSS classes in components
- Custom CSS in `src/styles/index.css`
- CSS modules supported (use `.module.css`)

### API Endpoint
Update `src/services/api.js`:
```javascript
const api = axios.create({
  baseURL: 'https://api.example.com/api'
})
```

## 🔄 State Management

### useAuthStore
- `user` - Current user object
- `token` - JWT access token
- `setUser(user, token)` - Set user and token
- `clearAuth()` - Clear auth state
- `setError(error)` - Set error message
- `setLoading(loading)` - Set loading state

### useContractStore
- `contracts` - Array of contracts
- `selectedContract` - Currently selected contract
- `risks` - Risk assessment data
- `addContract(contract)` - Add contract
- `setSelectedContract(contract)` - Select contract

## 🧪 Testing

### Manual Testing Checklist
- [ ] Register new account
- [ ] Login with credentials
- [ ] Upload PDF contract
- [ ] View contract list
- [ ] View contract details
- [ ] Review risk assessment
- [ ] Update profile
- [ ] Change password
- [ ] Logout
- [ ] Test on mobile devices

### Browser DevTools
- Redux DevTools for state debugging
- Network tab for API calls
- Storage tab for localStorage inspection

## 📊 Performance Optimization

### Code Splitting
```javascript
const ContractDetailsPage = React.lazy(() => import('@/pages/ContractDetailsPage'))
```

### Image Optimization
- Use appropriate image formats
- Optimize before uploading
- Lazy load images

### Bundle Analysis
```bash
npm install --save-dev rollup-plugin-visualizer
```

## 🐛 Troubleshooting

### npm not found
```bash
# Install Node.js from https://nodejs.org/
node --version  # Verify installation
npm --version
```

### Port 3000 in use
```bash
npm run dev -- --port 3001
```

### API requests failing
1. Check backend running: `http://localhost:8000/health`
2. Check CORS headers in backend
3. Verify proxy in `vite.config.js`

### State not persisting
- Check localStorage in browser console
- Verify token expires correctly
- Check auth interceptor

## 📚 Documentation

- [React](https://react.dev) - React documentation
- [Vite](https://vitejs.dev) - Vite guide
- [Tailwind CSS](https://tailwindcss.com) - Styling guide
- [Zustand](https://github.com/pmndrs/zustand) - State management
- [Axios](https://axios-http.com) - HTTP client

## 🤝 Contributing

1. Create feature branch: `git checkout -b feature/feature-name`
2. Commit changes: `git commit -m "Add feature"`
3. Push to branch: `git push origin feature/feature-name`
4. Open Pull Request

## 📝 License

This project is proprietary and confidential.

## 🆘 Support

For issues or questions:
1. Check the [Setup Guide](./SETUP.md)
2. Review browser console for errors
3. Check backend logs
4. Contact development team

## 🗺️ Roadmap

### Phase 1 (Current)
- ✅ Core authentication
- ✅ Contract upload
- ✅ Risk assessment display
- ✅ User profile management

### Phase 2 (Planned)
- [ ] Advanced search & filtering
- [ ] Contract comparison
- [ ] Export to PDF/Word
- [ ] Email notifications
- [ ] Analytics dashboard

### Phase 3 (Future)
- [ ] Real-time collaboration
- [ ] Audit trail
- [ ] Integration with document management systems
- [ ] Mobile app (React Native)

---

**Last Updated:** 2024
**Version:** 1.0.0
