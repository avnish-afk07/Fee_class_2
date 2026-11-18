import { StrictMode } from 'react';
import './App.css';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { CountProvider } from './CountContext.jsx';

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <CountProvider>
            <App />
        </CountProvider>
    </StrictMode>
);