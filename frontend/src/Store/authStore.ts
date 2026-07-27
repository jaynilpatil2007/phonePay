import { create } from "zustand";
import { toast } from "react-hot-toast";

import { axiosInstance } from "../lib/axios";
import type { AxiosError } from "axios";

interface AuthUser {
  _id: string;
  username: string;
  email: string;
  password: string;
}

interface SignupData {
  username: string;
  email: string;
  password: string;
}

interface SigninData {
  email: string;
  password: string;
}

interface AuthStore {
  authUser: AuthUser | null;
  signupLoad: boolean;
  signinLoad: boolean;

  check: () => Promise<void>;
  signup: (data: SignupData) => Promise<void>;
  signin: (data: SigninData) => Promise<void>;
  signout: () => Promise<void>;
}

export const useAuthStore = create<AuthStore>((set) => ({
  authUser: null,
  signupLoad: false,
  signinLoad: false,

  check: async () => {
    try {
      await axiosInstance.get("/auth/check");

      toast.success("User authenticated");
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      toast.error(err.response?.data.message || "Something went wrong");
    }
  },

  signup: async (data: SignupData) => {
    set({ signupLoad: true });
    try {
      const res = await axiosInstance.post("/auth/signup", data);
      set({ authUser: res.data.data });

      toast.success("Signup Successfully");
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      toast.error(err.response?.data.message || "Something went wrong");
    } finally {
      set({ signupLoad: false });
    }
  },

  signin: async (data: SigninData) => {
    set({ signinLoad: true });
    try {
      const res = await axiosInstance.post("/auth/signin", data);
      set({ authUser: res.data.data });

      toast.success("Signin Successfully");
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      toast.error(err.response?.data.message || "Something went wrong");
    } finally {
      set({ signinLoad: false });
    }
  },

  signout: async () => {
    try {
      await axiosInstance.post("/auth/signout");

      toast.success("Signout Successfully");
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      toast.error(err.response?.data.message || "Something went wrong");
    }
  },
}));
