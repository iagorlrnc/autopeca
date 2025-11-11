import { useState } from 'react';
import { CartProvider } from './contexts/CartContext';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './components/Home';
import Products from './components/Products';
import ProductDetail from './components/ProductDetail';
import Cart from './components/Cart';
import { Product } from './types';

type View = 'home' | 'products';

function App() {
  const [currentView, setCurrentView] = useState<View>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [categoryFilter, setCategoryFilter] = useState<string | undefined>();

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
  };

  const handleCategoryClick = (categorySlug: string) => {
    setCategoryFilter(categorySlug);
    setCurrentView('products');
  };

  const handleCategoriesClick = () => {
    setCategoryFilter(undefined);
    setCurrentView('products');
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-slate-50 flex flex-col">
        <Header
          onCartClick={() => setCartOpen(true)}
          onCategoriesClick={handleCategoriesClick}
        />

        <main className="flex-1">
          {currentView === 'home' && (
            <Home
              onProductClick={handleProductClick}
              onCategoryClick={handleCategoryClick}
            />
          )}

          {currentView === 'products' && (
            <Products
              onProductClick={handleProductClick}
              initialCategory={categoryFilter}
            />
          )}
        </main>

        <Footer />

        <ProductDetail
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
        />

        <Cart
          isOpen={cartOpen}
          onClose={() => setCartOpen(false)}
        />
      </div>
    </CartProvider>
  );
}

export default App;
