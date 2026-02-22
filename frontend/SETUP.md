# Frontend Setup Guide

## Prerequisites

Node.js 18+ and npm are required to run the frontend.

### Install Node.js

1. **Download from NodeJS official site:**
   - Visit https://nodejs.org/
   - Download the **LTS (Long Term Support)** version
   - Run the installer and follow the prompts

2. **Verify installation:**
   ```bash
   node --version
   npm --version
   ```

## Installation & Running

Once Node.js is installed:

### 1. Install Dependencies

```bash
cd frontend
npm install
```

This will install all packages including:
- React 18
- Vite
- Tailwind CSS
- Zustand (state management)
- Axios (HTTP client)
- React Router (navigation)
- React Icons

### 2. Start Development Server

```bash
npm run dev
```

The frontend will be available at: http://localhost:3000

### 3. Build for Production

```bash
npm run build
```

Output will be in the `dist/` directory.

## Project Structure

```
frontend/
├── src/
│   ├── pages/             # Page components
│   │   ├── HomePage.jsx         # Landing page (public)
│   │   ├── LoginPage.jsx        # Login form
│   │   ├── RegisterPage.jsx     # Registration form
│   │   ├── DashboardPage.jsx    # User dashboard (protected)
│   │   ├── UploadPage.jsx       # Contract upload
│   │   ├── ContractsPage.jsx    # Contracts list
│   │   ├── ContractDetailsPage.jsx # Single contract view
│   │   └── ProfilePage.jsx      # User profile & settings
│   ├── components/        # Reusable UI components
│   │   ├── Layout.jsx           # Main layout wrapper
│   │   ├── Navigation.jsx       # Top navbar
│   │   ├── Alert.jsx            # Alert messages
│   │   ├── LoadingSpinner.jsx   # Loading indicator
│   │   └── StatCards.jsx        # Stats and risk badges
│   ├── services/
│   │   └── api.js         # Axios API client with interceptors
│   ├── stores/
│   │   └── authStore.js   # Zustand state management
│   ├── styles/
│   │   ├── global.css     # Global styles
│   │   └── index.css      # Tailwind + custom classes
│   ├── App.jsx            # Main app with routing
│   └── main.jsx           # Entry point
├── package.json           # Dependencies
├── vite.config.js         # Vite configuration
├── tailwind.config.js     # Tailwind CSS config
├── postcss.config.js      # PostCSS config
└── index.html             # HTML entry point
```

## Features

- ✅ Professional UI with Tailwind CSS
- ✅ User authentication (login/register)
- ✅ Contract upload with drag-drop
- ✅ Risk assessment visualization
- ✅ Contract list with filtering
- ✅ User profile management
- ✅ Responsive design (mobile-first)
- ✅ State management with Zustand
- ✅ API integration with Axios
- ✅ Protected routes

## Environment Variables

The frontend automatically proxies API requests to `http://localhost:8000/api` during development.

For production, update the API endpoint in `src/services/api.js`:

```javascript
const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:8000/api',
})
```

## Troubleshooting

### Port 3000 already in use
```bash
# Change the port in vite.config.js or use:
npm run dev -- --port 3001
```

### API requests failing
1. Ensure backend is running on `http://localhost:8000`
2. Check CORS configuration in FastAPI backend
3. Verify `/api` proxy in `vite.config.js`

### Module not found errors
```bash
# Clear cache and reinstall
rm -r node_modules package-lock.json
npm install
```

## Development Workflow

1. **Start backend:**
   ```bash
   cd c:\Users\sirib\contract_ai_backend
   python -m uvicorn main:app --reload
   ```

2. **Start frontend:**
   ```bash
   cd c:\Users\sirib\contract_ai_backend\frontend
   npm run dev
   ```

3. **Open in browser:**
   - http://localhost:3000

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint (if configured)

## Next Steps

1. Install Node.js if not already installed
2. Run `npm install` in the frontend directory
3. Start both backend and frontend
4. Navigate to http://localhost:3000
5. Test the authentication flow and contract upload

## Support

For issues with specific components or features, refer to:
- React: https://react.dev
- Vite: https://vitejs.dev
- Tailwind CSS: https://tailwindcss.com
- Zustand: https://github.com/pmndrs/zustand
