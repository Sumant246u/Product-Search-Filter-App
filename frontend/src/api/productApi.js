import axios from "axios";

const API = axios.create({
    baseURL: import.meta.env.VITE_API_URL,
    withCredentials:true
});

// Get products
export const getProductsAPi = async(params)=>{
    const response = await API.get("/api/products", {
        params,
    });

    return response.data;
};

// Get Single product
export const getSingleProduct = async(id)=>{
    const response = await API.get(`/api/products/${id}`);

    return response.data;
};

// Create product
export const createProductAPi = async(productData)=>{
    const response = await API.post("/api/products",productData);

    return response.data;
};

// Update product
export const updateProductApi = async(id, productData)=>{
    const response = await API.put(`/api/products/${id}`, productData);
    return response.data;
}

// Delete product
export const Deleteproduct = async(id)=>{
    const response = await API.delete(`/api/products/${id}`);
    return response.data;
}

export default API;