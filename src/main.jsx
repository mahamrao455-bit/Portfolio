import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import { REDUCE } from './data.js';
import './index.css';

if (REDUCE) document.documentElement.classList.add('rm');
createRoot(document.getElementById('root')).render(<App />);
