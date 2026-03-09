import axios from "axios";

const useAxios = () => {
  const axiosInstance = axios.create({
    baseURL: "https://easy-mart-backend-puce.vercel.app",
    withCredentials: true,
  });

  return axiosInstance;
};

export default useAxios;
