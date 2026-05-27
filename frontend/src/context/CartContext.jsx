import { createContext, useContext, useReducer, useEffect } from 'react';

const API = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

// Generate or retrieve session ID
const getSessionId = () => {
  let id = localStorage.getItem('shop_session');
  if (!id) { id = Math.random().toString(36).slice(2); localStorage.setItem('shop_session', id); }
  return id;
};

const CartContext = createContext(null);

const initialState = { items: [], loading: false, sessionId: getSessionId() };

function cartReducer(state, action) {
  switch (action.type) {
    case 'SET_ITEMS': return { ...state, items: action.payload, loading: false };
    case 'SET_LOADING': return { ...state, loading: action.payload };
    default: return state;
  }
}

export function CartProvider({ children }) {
  const [state, dispatch] = useReducer(cartReducer, initialState);

  const fetchCart = async () => {
    try {
      const res = await fetch(`${API}/cart/${state.sessionId}`);
      const data = await res.json();
      dispatch({ type: 'SET_ITEMS', payload: data.items || [] });
    } catch (e) { console.error(e); }
  };

  useEffect(() => { fetchCart(); }, []);

  const addToCart = async (productId, quantity = 1) => {
    dispatch({ type: 'SET_LOADING', payload: true });
    const res = await fetch(`${API}/cart/${state.sessionId}/add`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, quantity }),
    });
    const data = await res.json();
    dispatch({ type: 'SET_ITEMS', payload: data.items || [] });
  };

  const updateQuantity = async (productId, quantity) => {
    const res = await fetch(`${API}/cart/${state.sessionId}/update`, {
      method: 'PUT', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId, quantity }),
    });
    const data = await res.json();
    dispatch({ type: 'SET_ITEMS', payload: data.items || [] });
  };

  const clearCart = async () => {
    await fetch(`${API}/cart/${state.sessionId}`, { method: 'DELETE' });
    dispatch({ type: 'SET_ITEMS', payload: [] });
  };

  const placeOrder = async (customer, shipping) => {
    const res = await fetch(`${API}/orders`, {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ sessionId: state.sessionId, customer, shipping }),
    });
    if (!res.ok) throw new Error('Order failed');
    return await res.json();
  };

  const total = state.items.reduce((sum, i) => sum + i.product.price * i.quantity, 0);
  const count = state.items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <CartContext.Provider value={{ ...state, total, count, addToCart, updateQuantity, clearCart, placeOrder, fetchCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
