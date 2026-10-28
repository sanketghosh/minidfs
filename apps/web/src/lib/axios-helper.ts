import { API_BASE_URL } from "@/constants";
import axios from "axios";

const createAxiosApi = (baseURL: string = API_BASE_URL) => {
  const axiosApi = axios.create({
    baseURL,
    timeout: 5000,
    headers: {
      "Content-Type": "application/json",
    },
    withCredentials: true,
  });

  axiosApi.interceptors.response.use(
    (response) => response,
    (error) => {
      if (error.response?.status === 401) {
        return Promise.reject(new Error("Unauthorized access."));
      }

      return Promise.reject(error);
    },
  );

  return axiosApi;
};

export const axiosApi = createAxiosApi();
export default axiosApi;
export { createAxiosApi };
