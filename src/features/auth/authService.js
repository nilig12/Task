import axiosInstance from "../../utils/axiosInstance";

export const registerUser = async (userData) => {
    const response = await axiosInstance.post("/users/add", userData);
    return response.data;
};

export const loginUser = async (userData) => {
    const response = await axiosInstance.post("/auth/login", {
        ...userData,
        expiresInMins: 60
    });
    return response.data;
};
