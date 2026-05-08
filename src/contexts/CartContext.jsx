import React, { createContext, useContext, useEffect, useState } from 'react';

const CartContext = createContext(null);

export const useCart = () => {
    return useContext(CartContext);
};

export const CartProvider = ({ children }) => {
    // cart: { id, name, price, quantity }
    const [cart, setCart] = useState(() => {
        try {
            const raw = localStorage.getItem('cart');
            return raw ? JSON.parse(raw) : [];
        } catch (e) {
            console.error('Failed to parse cart from localStorage', e);
            return [];
        }
    });

    // persist
    useEffect(() => {
        try {
            localStorage.setItem('cart', JSON.stringify(cart));
        } catch (e) {
            console.error('Failed to save cart to localStorage', e);
        }
    }, [cart]);

    const addItem = (item, quantity = 1) => {
        setCart(prev => {
            const idx = prev.findIndex(i => i.id === item.id);
            if (idx > -1) {
                const copy = [...prev];
                copy[idx] = { ...copy[idx], quantity: copy[idx].quantity + quantity };
                return copy;
            }
            return [...prev, { ...item, quantity }];
        });
    };

    const removeItem = (id) => {
        setCart(prev => prev.filter(i => i.id !== id));
    };

    const updateQuantity = (id, quantity) => {
        setCart(prev => prev.map(i => (i.id === id ? { ...i, quantity } : i)));
    };

    const clearCart = () => setCart([]);

    const cartCount = cart.reduce((s, i) => s + (i.quantity || 0), 0);
    const cartTotal = cart.reduce((s, i) => s + (i.price || 0) * (i.quantity || 0), 0);

    const value = {
        cart,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        cartCount,
        cartTotal,
    };

    return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export default CartContext;
