import React from 'react';
import ReactDOM from 'react-dom/client';
import { RouterProvider } from '@tanstack/react-router';

// Import the pre-configured router instance directly from your routes folder
import { router } from './routes/routeTree';

// Import your global styles
import './styles/index.css';

// Bootstrap the React application layers directly into the DOM entry anchor point
ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>
);