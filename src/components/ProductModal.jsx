import React from "react";
import { X } from "lucide-react";

const ProductModal = ({ product, onClose, onAddToCart }) => {
    if (!product) return null;

    return (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4" onClick={onClose}>
            <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
                <div className="relative">
                    <button
                        className="absolute top-4 right-4 bg-white rounded-full p-2 shadow-md hover:bg-gray-100 transition z-10"
                        onClick={onClose}
                    >
                        <X size={20} />
                    </button>
                    <img src={product.thumbnail} alt={product.title} className="w-full h-72 object-cover rounded-t-2xl" />
                </div>

                <div className="p-6">
                    <div className="flex items-start justify-between mb-3">
                        <div>
                            <h2 className="text-2xl font-bold text-gray-800 mb-1">{product.title}</h2>
                            <p className="text-sm text-gray-400 capitalize">{product.category}</p>
                        </div>
                        <div className="text-right">
                            <p className="text-3xl font-bold text-black">${product.price}</p>
                            <p className="text-sm text-yellow-500 mt-1">⭐ {product.rating}</p>
                        </div>
                    </div>

                    <p className="text-gray-600 text-sm leading-relaxed mb-4">{product.description}</p>

                    <div className="grid grid-cols-2 gap-3 mb-4 text-sm">
                        <div className="bg-gray-50 p-3 rounded-lg">
                            <p className="text-gray-500 text-xs">Brand</p>
                            <p className="font-semibold text-gray-800">{product.brand || "N/A"}</p>
                        </div>
                        <div className="bg-gray-50 p-3 rounded-lg">
                            <p className="text-gray-500 text-xs">Stock</p>
                            <p className="font-semibold text-gray-800">{product.stock || "N/A"} units</p>
                        </div>
                    </div>

                    {product.tags && product.tags.length > 0 && (
                        <div className="mb-4">
                            <p className="text-xs text-gray-500 mb-2">Tags</p>
                            <div className="flex flex-wrap gap-2">
                                {product.tags.map((tag, i) => (
                                    <span key={i} className="bg-gray-100 text-gray-600 text-xs px-3 py-1 rounded-full">
                                        {tag}
                                    </span>
                                ))}
                            </div>
                        </div>
                    )}

                    <button
                        className="w-full bg-black hover:bg-gray-800 text-white py-3 rounded-lg font-semibold transition"
                        onClick={() => {
                            onAddToCart(product);
                            onClose();
                        }}
                    >
                        Add to Cart
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductModal;
