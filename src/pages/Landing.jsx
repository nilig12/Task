import React from "react";
import { useNavigate } from "react-router-dom";

const Landing = () => {
    const navigate = useNavigate();

    return (
        <div className="min-h-screen grid grid-cols-2">
            {/* Left - Image */}
            <div className="relative">
                <img
                    src="https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&auto=format&fit=crop"
                    alt="shopping"
                    className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-black/40" />
            </div>

            {/* Right - Content */}
            <div className="flex flex-col items-center justify-center px-16 bg-white">
                <h1 className="text-4xl font-extrabold text-gray-800 mb-4 text-center">
                    Welcome to <span className="text-black">ShopApp</span>
                </h1>
                <p className="text-gray-500 text-base text-center max-w-sm mb-8">
                    Browse thousands of products, filter by category, and manage your cart — all in one place.
                </p>
                <div className="flex flex-col gap-3 w-full max-w-xs">
                    <button
                        className="bg-black hover:bg-gray-800 text-white py-3 rounded-lg font-semibold transition"
                        onClick={() => navigate("/login")}
                    >
                        Get Started
                    </button>
                    <button
                        className="border border-black text-black hover:bg-gray-100 py-3 rounded-lg font-semibold transition"
                        onClick={() => navigate("/login")}
                    >
                        Login
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Landing;
