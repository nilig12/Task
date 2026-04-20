import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProducts, getProductsByCategory, getCategories, setCategory, setPage } from "../features/product/productSlice";
import { addToCart } from "../features/cart/cartSlice";
import { toast } from "react-toastify";
import Navbar from "../components/Navbar";
import ProductModal from "../components/ProductModal";

const Home = () => {
    const dispatch = useDispatch();
    const [selectedProduct, setSelectedProduct] = useState(null);
    const { products, categories, selectedCategory, total, currentPage, limit, isLoading, isError, message } = useSelector((state) => state.product);

    const totalPages = Math.ceil(total / limit);
    const skip = (currentPage - 1) * limit;

    useEffect(() => {
        dispatch(getCategories());
    }, [dispatch]);

    useEffect(() => {
        if (selectedCategory) {
            dispatch(getProductsByCategory({ category: selectedCategory, limit, skip }));
        } else {
            dispatch(getProducts({ limit, skip }));
        }
    }, [dispatch, selectedCategory, currentPage]);

    useEffect(() => {
        if (isError) toast.error(message || "Failed to fetch products.");
    }, [isError, message]);

    const handleAddToCart = (product) => {
        dispatch(addToCart(product));
        toast.success(`${product.title} added to cart!`);
    };

    return (
        <div className="min-h-screen bg-gray-100">
            <Navbar />

            {selectedProduct && (
                <ProductModal
                    product={selectedProduct}
                    onClose={() => setSelectedProduct(null)}
                    onAddToCart={handleAddToCart}
                />
            )}

            <div className="max-w-7xl mx-auto px-4 py-6">
                {/* Filter Row */}
                <div className="flex items-center justify-between mb-6">
                    <select
                        className="border border-gray-300 rounded-lg px-4 py-2 text-sm outline-none focus:ring-2 focus:ring-black min-w-48"
                        value={selectedCategory}
                        onChange={(e) => dispatch(setCategory(e.target.value))}
                    >
                        <option value="">All Categories</option>
                        {categories.map((cat) => (
                            <option key={cat.slug} value={cat.slug}>{cat.name}</option>
                        ))}
                    </select>
                    <p className="text-sm text-gray-500">{total} products found</p>
                </div>

                {/* Products Grid */}
                {isLoading ? (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                        {Array.from({ length: 10 }).map((_, i) => (
                            <div key={i} className="bg-white rounded-xl shadow-sm overflow-hidden flex flex-col animate-pulse">
                                <div className="w-full h-44 bg-gray-200" />
                                <div className="p-3 flex flex-col gap-2">
                                    <div className="h-3 bg-gray-200 rounded w-3/4" />
                                    <div className="h-3 bg-gray-200 rounded w-1/2" />
                                    <div className="h-3 bg-gray-200 rounded w-1/4" />
                                    <div className="h-7 bg-gray-200 rounded mt-2" />
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-5">
                        {products.map((product) => (
                            <div
                                key={product.id}
                                className="bg-white rounded-xl shadow-sm overflow-hidden flex flex-col hover:shadow-md transition cursor-pointer"
                                onClick={() => setSelectedProduct(product)}
                            >
                                <img src={product.thumbnail} alt={product.title} className="w-full h-44 object-cover" />
                                <div className="p-3 flex flex-col flex-1">
                                    <h4 className="text-sm font-semibold text-gray-800 mb-1 line-clamp-1">{product.title}</h4>
                                    <p className="text-xs text-gray-400 capitalize mb-2">{product.category}</p>
                                    <div className="flex items-center justify-between mb-3">
                                        <span className="text-black font-bold text-sm">${product.price}</span>
                                        <span className="text-xs text-yellow-500">⭐ {product.rating}</span>
                                    </div>
                                    <button
                                        className="mt-auto bg-black hover:bg-gray-800 text-white text-xs font-semibold py-2 rounded-lg transition"
                                        onClick={(e) => { e.stopPropagation(); handleAddToCart(product); }}
                                    >
                                        Add to Cart
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                    <div className="flex justify-end items-center gap-1 mt-10">
                        <button
                            className="px-4 py-2 rounded-lg text-sm font-medium bg-white border border-gray-200 hover:bg-black hover:text-white hover:border-black transition disabled:opacity-30 disabled:cursor-not-allowed"
                            disabled={currentPage === 1}
                            onClick={() => dispatch(setPage(currentPage - 1))}
                        >
                            ← Prev
                        </button>
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                            <button
                                key={page}
                                className={`w-9 h-9 rounded-lg text-sm font-semibold border transition ${
                                    currentPage === page
                                        ? "bg-black text-white border-black shadow-md"
                                        : "bg-white border-gray-200 text-gray-600 hover:bg-black hover:text-white hover:border-black"
                                }`}
                                onClick={() => dispatch(setPage(page))}
                            >
                                {page}
                            </button>
                        ))}
                        <button
                            className="px-4 py-2 rounded-lg text-sm font-medium bg-white border border-gray-200 hover:bg-black hover:text-white hover:border-black transition disabled:opacity-30 disabled:cursor-not-allowed"
                            disabled={currentPage === totalPages}
                            onClick={() => dispatch(setPage(currentPage + 1))}
                        >
                            Next →
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Home;
