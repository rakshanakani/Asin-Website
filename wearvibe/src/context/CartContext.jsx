/**
 * WearVibe — Cart Context
 * Manages shopping cart state with localStorage persistence.
 */
import { createContext, useContext, useReducer, useEffect } from 'react';

const CartContext = createContext(null);

/** Load cart from localStorage */
const loadCart = () => {
  try {
    const saved = localStorage.getItem('wearvibe_cart');
    return saved ? JSON.parse(saved) : [];
  } catch {
    return [];
  }
};

/** Cart reducer for predictable state updates */
function cartReducer(state, action) {
  switch (action.type) {
    case 'ADD_ITEM': {
      const { product, size, color, quantity = 1 } = action.payload;
      const key = `${product.id}-${size}-${color}`;
      const existing = state.find((item) => item.key === key);

      if (existing) {
        return state.map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...state,
        {
          key,
          id: product.id,
          name: product.name,
          price: product.price,
          originalPrice: product.originalPrice,
          image: product.images[0],
          size,
          color,
          quantity,
          slug: product.slug,
        },
      ];
    }

    case 'REMOVE_ITEM':
      return state.filter((item) => item.key !== action.payload);

    case 'UPDATE_QUANTITY':
      return state.map((item) =>
        item.key === action.payload.key
          ? { ...item, quantity: Math.max(1, action.payload.quantity) }
          : item
      );

    case 'CLEAR_CART':
      return [];

    default:
      return state;
  }
}

export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, [], loadCart);

  /* Persist cart to localStorage on every change */
  useEffect(() => {
    localStorage.setItem('wearvibe_cart', JSON.stringify(cart));
  }, [cart]);

  const addToCart = (product, size, color, quantity = 1) =>
    dispatch({ type: 'ADD_ITEM', payload: { product, size, color, quantity } });

  const removeFromCart = (key) =>
    dispatch({ type: 'REMOVE_ITEM', payload: key });

  const updateQuantity = (key, quantity) =>
    dispatch({ type: 'UPDATE_QUANTITY', payload: { key, quantity } });

  const clearCart = () => dispatch({ type: 'CLEAR_CART' });

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const cartTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within CartProvider');
  return context;
}

export default CartContext;
