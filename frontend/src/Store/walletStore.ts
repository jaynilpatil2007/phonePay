import { create } from "zustand";
import { axiosInstance } from "../lib/axios";

interface transferData {
  username: string;
  amount: number;
}

interface transactionData {
  _id: string;
  username: string;
  senderId: string;
  amount: number;
  createdAt: string;
  updatedAt: string;
}

interface WalletStore {
  balance: number;
  transactions: transactionData[];
  transactionsLoading: boolean;
  transferLoading: boolean;
  getBalance: () => Promise<void>;
  getTransactions: () => Promise<void>;
  transfer: (data: transferData) => Promise<void>;
}

export const useWalletStore = create<WalletStore>((set) => ({
  balance: 0,
  transactions: [],
  transactionsLoading: false,
  transferLoading: false,

  getBalance: async () => {
    set({ transferLoading: true });
    try {
      const res = await axiosInstance.get("/wallet/balance");
      set({ balance: res.data.data.balance });
    } catch (error) {
      console.error("Error fetching balance:", error);
    } finally {
      set({ transferLoading: false });
    }
  },

  getTransactions: async () => {
    set({ transactionsLoading: true });
    try {
      const res = await axiosInstance.get("/wallet/transaction");
      const data = res.data.data;
      set({
        transactions: Array.isArray(data) ? data : data ? [data] : [],
      });
      console.log(res);
    } catch (error) {
      console.error("Error fetching transactions:", error);
    } finally {
      set({ transactionsLoading: false });
    }
  },

  transfer: async (data: transferData) => {
    set({ transferLoading: true });
    try {
      await axiosInstance.post("/wallet/transfer", data);
      await useWalletStore.getState().getBalance();
      await useWalletStore.getState().getTransactions();
    } catch (error) {
      console.error("Error transferring funds:", error);
    } finally {
      set({ transferLoading: false });
    }
  },
}));
