import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { logout } from "../features/auth/authSlice";
import { ShoppingCart } from "lucide-react";

const Navbar = () => {
    const dispatch = useDispatch();
    const navigate = useNavigate();
    const cartCount = useSelector((state) =>
        state.cart.cartItems.reduce((total, item) => total + item.quantity, 0)
    );

    const handleLogout = () => {
        dispatch(logout());
        navigate("/login");
    };

    return (
        <nav className="bg-black px-6 py-4 flex items-center justify-between shadow-md">
            <h2 className="text-white text-xl font-bold cursor-pointer" onClick={() => navigate("/home")}>
                ShopApp
            </h2>
            <div className="flex items-center gap-6">
                <div className="relative cursor-pointer flex items-center gap-2" onClick={() => navigate("/cart")}>
                    <ShoppingCart className="text-white" size={22} />
                    <span className="text-white text-sm">Cart</span>
                    {cartCount > 0 && (
                        <span className="absolute -top-2 -right-3 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                            {cartCount}
                        </span>
                    )}
                </div>
                <button
                    className="bg-white text-black font-semibold px-4 py-2 rounded-lg hover:bg-gray-100 transition"
                    onClick={handleLogout}
                >
                    Logout
                </button>
            </div>
        </nav>
    );
};

export default Navbar;
