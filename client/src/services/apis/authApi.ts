import { axiosInstance } from "./axiosInstance";

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    username: string;
    email: string;
  };
}

export const loginApi = async (email: string, password: string): Promise<AuthResponse> => {
  const { data } = await axiosInstance.post<AuthResponse>("/auth/login", { email, password });
  return data;
};

export const signupApi = async (
  username: string,
  email: string,
  password: string
): Promise<AuthResponse> => {
  const { data } = await axiosInstance.post<AuthResponse>("/auth/signup", {
    username,
    email,
    password,
  });
  return data;
};