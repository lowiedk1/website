import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './product.css';
import ProductPage from './ProductPage.jsx';
import SmoothScroll from '../components/SmoothScroll/SmoothScroll.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <SmoothScroll>
      <ProductPage />
    </SmoothScroll>
  </StrictMode>,
);
