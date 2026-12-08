import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './App';
import './styles/global.css';
import './styles/chrome.css';
import './styles/footer.css';
import './styles/home.css';
import './styles/home2.css';
import './styles/curated.css';
import './styles/curated2.css';
import './styles/curated3.css';
import './styles/curated4.css';
import './styles/shop.css';
import './styles/product.css';
import './styles/cart.css';
import './styles/checkout.css';
import './styles/studio.css';
import './styles/studio2.css';
import './styles/pages.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
