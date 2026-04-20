import axiosInstance from "../../utils/axiosInstance";

export const fetchProducts = async ({ limit, skip }) => {
    const response = await axiosInstance.get(`/products?limit=${limit}&skip=${skip}`);
    return response.data;
};

export const fetchProductsByCategory = async ({ category, limit, skip }) => {
    const response = await axiosInstance.get(`/products/category/${category}?limit=${limit}&skip=${skip}`);
    return response.data;
};

export const fetchCategories = async () => {
    const response = await axiosInstance.get("/products/categories");
    return response.data;
};
