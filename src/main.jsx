import { createRoot } from 'react-dom/client';
import App from './App.jsx';
import './styles.css';

// Always start at the top after a refresh: no restored scroll position, no #section jump.
if ('scrollRestoration' in history) history.scrollRestoration = 'manual';
if (location.hash) history.replaceState(null, '', location.pathname + location.search);
window.scrollTo(0, 0);
window.addEventListener('beforeunload', () => window.scrollTo(0, 0));

createRoot(document.getElementById('root')).render(<App />);
