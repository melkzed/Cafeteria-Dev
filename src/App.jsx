import { useMemo, useState } from 'react';
import { products } from './data/products.js';
import Header from './components/Header.jsx';
import AccessibilityMenu from './components/AccessibilityMenu.jsx';
import Hero from './components/Hero.jsx';
import Menu from './components/Menu.jsx';
import About from './components/About.jsx';
import Reviews from './components/Reviews.jsx';
import Address from './components/Address.jsx';
import Footer from './components/Footer.jsx';
import CartSidebar from './components/CartSidebar.jsx';
import CheckoutModal from './components/CheckoutModal.jsx';
import ProductModal from './components/ProductModal.jsx';
import Toast from './components/Toast.jsx';

export default function App() {
  const [cart, setCart] = useState({});
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [toast, setToast] = useState('');

  const cartItems = useMemo(() => Object.values(cart), [cart]);
  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.qty, 0),
    [cartItems]
  );
  const cartTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.price * item.qty, 0),
    [cartItems]
  );

  function showToast(message) {
    setToast(message);
  }

  function addToCart(productId) {
    const product = products.find((item) => item.id === productId);
    if (!product) return;

    setCart((currentCart) => {
      const currentItem = currentCart[productId] || { ...product, qty: 0 };
      return {
        ...currentCart,
        [productId]: {
          ...currentItem,
          qty: currentItem.qty + 1
        }
      };
    });
    showToast(`${product.name} adicionado!`);
  }

  function changeQty(productId, delta) {
    setCart((currentCart) => {
      const currentItem = currentCart[productId];
      if (!currentItem) return currentCart;

      const nextQty = currentItem.qty + delta;
      if (nextQty <= 0) {
        const { [productId]: _removed, ...rest } = currentCart;
        return rest;
      }

      return {
        ...currentCart,
        [productId]: {
          ...currentItem,
          qty: nextQty
        }
      };
    });
  }

  function removeFromCart(productId) {
    setCart((currentCart) => {
      const { [productId]: _removed, ...rest } = currentCart;
      return rest;
    });
  }

  function clearCart() {
    setCart({});
  }

  function startCheckout() {
    if (cartCount === 0) return;
    setCartOpen(false);
    setCheckoutOpen(true);
  }

  return (
    <>
      <AccessibilityMenu />
      <Header cartCount={cartCount} onOpenCart={() => setCartOpen(true)} />
      <Hero />
      <Menu
        products={products}
        onAddToCart={addToCart}
        onShowDetails={setSelectedProduct}
      />
      <About />
      <Reviews />
      <Address />
      <Footer />
      <ProductModal
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />
      <CartSidebar
        open={cartOpen}
        items={cartItems}
        total={cartTotal}
        onClose={() => setCartOpen(false)}
        onCheckout={startCheckout}
        onChangeQty={changeQty}
        onRemove={removeFromCart}
      />
      <CheckoutModal
        open={checkoutOpen}
        items={cartItems}
        total={cartTotal}
        cartCount={cartCount}
        onClose={() => setCheckoutOpen(false)}
        onClearCart={clearCart}
        showToast={showToast}
      />
      <Toast message={toast} onDone={() => setToast('')} />
    </>
  );
}
