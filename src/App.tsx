import { HashRouter, Route, Routes } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import { HomePage } from './pages/HomePage';
import { OwnerReviewPage } from './pages/OwnerReviewPage';

export default function App() {
  return (
    <CartProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/review" element={<OwnerReviewPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </HashRouter>
    </CartProvider>
  );
}
