import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { removeFromCart, incrementQuantity, decrementQuantity, clearCart } from "../features/cart/cartSlice";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";

const Cart = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const { cartItems } = useSelector((state) => state.cart);

    const totalPrice = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

    const handleRemove = (item) => {
        dispatch(removeFromCart(item.id));
        toast.info(`${item.title} removed from cart.`);
    };

    const handleCheckout = () => {
        dispatch(clearCart());
        toast.success("Order placed successfully!");
        navigate("/home");
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />

            <div className="max-w-6xl mx-auto px-4 py-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Cart</h2>

                {cartItems.length === 0 ? (
                    <div className="text-center py-20 text-gray-500">
                        <p className="text-lg mb-4">Your cart is empty.</p>
                        <button
                            className="bg-black hover:bg-gray-800 text-white px-6 py-2 rounded-lg font-semibold transition"
                            onClick={() => navigate("/home")}
                        >
                            Continue Shopping
                        </button>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
                        {/* Cart Items */}
                        <div className="lg:col-span-2 flex flex-col gap-4">
                            {cartItems.map((item) => (
                                <div key={item.id} className="bg-white rounded-xl shadow-sm p-4 flex gap-4">
                                    <img src={item.thumbnail} alt={item.title} className="w-24 h-24 object-cover rounded-lg flex-shrink-0" />
                                    <div className="flex-1">
                                        <h4 className="text-sm font-semibold text-gray-800 mb-1">{item.title}</h4>
                                        <p className="text-xs text-gray-400 capitalize mb-1">{item.category}</p>
                                        <p className="text-xs text-gray-500 mb-3">${item.price.toFixed(2)} each</p>
                                        <div className="flex items-center gap-3">
                                            <button
                                                className="w-7 h-7 rounded-lg border border-gray-300 bg-gray-50 hover:bg-gray-100 flex items-center justify-center text-lg"
                                                onClick={() => dispatch(decrementQuantity(item.id))}
                                            >−</button>
                                            <span className="text-sm font-semibold w-5 text-center">{item.quantity}</span>
                                            <button
                                                className="w-7 h-7 rounded-lg border border-gray-300 bg-gray-50 hover:bg-gray-100 flex items-center justify-center text-lg"
                                                onClick={() => dispatch(incrementQuantity(item.id))}
                                            >+</button>
                                        </div>
                                    </div>
                                    <div className="flex flex-col items-end justify-between">
                                        <p className="text-black font-bold text-base">${(item.price * item.quantity).toFixed(2)}</p>
                                        <button
                                            className="text-xs font-semibold text-red-500 bg-red-50 hover:bg-red-100 px-3 py-1 rounded-lg transition"
                                            onClick={() => handleRemove(item)}
                                        >
                                            Remove
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Order Summary */}
                        <div className="bg-white rounded-xl shadow-sm p-6 sticky top-4">
                            <h3 className="text-lg font-bold text-gray-800 mb-5">Order Summary</h3>
                            <div className="flex justify-between text-sm text-gray-600 mb-3">
                                <span>Total Items</span>
                                <span>{totalItems}</span>
                            </div>
                            <div className="flex justify-between text-sm text-gray-600 mb-6 border-t pt-3">
                                <span className="font-semibold">Total Price</span>
                                <span className="text-black font-bold text-base">${totalPrice.toFixed(2)}</span>
                            </div>
                            <button
                                className="w-full bg-black hover:bg-gray-800 text-white py-3 rounded-lg font-semibold transition mb-3"
                                onClick={handleCheckout}
                            >
                                Place Order
                            </button>
                            <button
                                className="w-full bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 rounded-lg text-sm transition"
                                onClick={() => navigate("/home")}
                            >
                                Continue Shopping
                            </button>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Cart;
