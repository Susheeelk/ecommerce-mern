import axios from "axios";

const axiosInstance = axios.create({
    baseURL: "https://ecommerce-mern-backend-knjj.onrender.com/api", // change if needed
    withCredentials: true, // important for HTTP-only cookies
});

export default axiosInstance;
