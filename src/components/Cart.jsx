import React from 'react';
import { useCart } from '../contexts/CartContext';
import { Link } from 'react-router-dom';

const Cart = () => {
    const { cart, updateQuantity, removeItem, clearCart, cartTotal } = useCart() || { cart: [] };

    if (!cart || cart.length === 0) {
        return (
            <div className="container mt-4">
                <h2>Your cart is empty</h2>
                <p>
                    <Link to="/">Continue shopping</Link>
                </p>
            </div>
        );
    }

    return (
        <div className="container mt-4">
            <h2>Your Cart</h2>
            <table className="table">
                <thead>
                    <tr>
                        <th>Product</th>
                        <th>Price</th>
                        <th>Quantity</th>
                        <th>Subtotal</th>
                        <th></th>
                    </tr>
                </thead>
                <tbody>
                    {cart.map(item => (
                        <tr key={item.id}>
                            <td>{item.name}</td>
                            <td>${(item.price || 0).toFixed(2)}</td>
                            <td>
                                <input
                                    type="number"
                                    min="1"
                                    value={item.quantity}
                                    onChange={e => updateQuantity(item.id, Math.max(1, Number(e.target.value) || 1))}
                                    style={{ width: 80 }}
                                />
                            </td>
                            <td>${((item.price || 0) * (item.quantity || 0)).toFixed(2)}</td>
                            <td>
                                <button className="btn btn-sm btn-danger" onClick={() => removeItem(item.id)}>
                                    Remove
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>

            <div className="d-flex justify-content-between align-items-center">
                <div>
                    <button className="btn btn-secondary me-2" onClick={clearCart}>
                        Clear Cart
                    </button>
                    <Link to="/">Continue shopping</Link>
                </div>
                <div>
                    <strong>Total: </strong>${cartTotal.toFixed(2)}
                    <Link to="/makepayment" className="btn btn-primary ms-3">
                        Checkout
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Cart;
