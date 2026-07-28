import { useWalletStore } from "../Store/walletStore";
import { useEffect, useState } from "react";

import {
  CreditCard,
  Wallet,
  History,
  ArrowUpRight,
  Bell,
} from "lucide-react";
import PaymentModal from "../components/PaymentModel";

export default function Home() {

  const [openPayment, setOpenPayment] = useState(false);

  const { balance, transactions, transactionsLoading, transfer, transferLoading, getBalance, getTransactions } = useWalletStore();

  useEffect(() => {
    getBalance();
    getTransactions();
  }, [getBalance, getTransactions]);

  const handlePayment = async (
    username: string,
    amount: number
  ) => {
    await transfer({
      username,
      amount,
    });

    setOpenPayment(false);
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* Navbar */}
      <nav className="flex items-center justify-between bg-purple-700 px-10 py-4 text-white shadow-lg">
        <div className="text-2xl font-bold">PhonePay Clone</div>

        <div className="flex items-center gap-5">
          <Bell className="cursor-pointer" />
          <img
            src="https://i.pravatar.cc/100"
            alt="profile"
            className="h-10 w-10 rounded-full border-2 border-white"
          />
        </div>
      </nav>

      <div className="mx-auto max-w-6xl p-8">
        {/* Hero */}
        <div className="mb-8 rounded-3xl bg-gradient-to-r from-purple-700 to-violet-500 p-10 text-white shadow-xl">
          <h1 className="text-4xl font-bold">
            Welcome Back
          </h1>

          <p className="mt-2 text-purple-100">
            Send money, check your balance and manage all your payments from one place.
          </p>

          <button
            onClick={() => setOpenPayment(true)}
            className="mt-6 rounded-xl bg-white px-6 py-3 font-semibold text-purple-700 transition hover:scale-105"
          >
            Make a Payment
          </button>
        </div>

        {/* Quick Actions */}
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
            <Wallet className="mb-4 h-10 w-10 text-purple-600" />

            <h2 className="text-xl font-semibold">
              Check Balance
            </h2>

            <p className="mt-2 text-gray-500">
              View your current wallet balance instantly.
            </p>

            <button className="mt-5 text-purple-600 font-semibold">
              View →
            </button>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
            <History className="mb-4 h-10 w-10 text-purple-600" />

            <h2 className="text-xl font-semibold">
              Transaction History
            </h2>

            <p className="mt-2 text-gray-500">
              Check all your previous payments.
            </p>

            <button className="mt-5 text-purple-600 font-semibold">
              Open →
            </button>
          </div>

          <div className="rounded-2xl bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
            <CreditCard className="mb-4 h-10 w-10 text-purple-600" />

            <h2 className="text-xl font-semibold">
              Bank Accounts
            </h2>

            <p className="mt-2 text-gray-500">
              Manage your linked bank accounts.
            </p>

            <button className="mt-5 text-purple-600 font-semibold">
              Manage →
            </button>
          </div>
        </div>

        {/* Balance */}
        <div className="mt-8 rounded-3xl bg-white p-8 shadow-lg">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-500">
                Wallet Balance
              </p>

              <h2 className="mt-2 text-4xl font-bold">
                ₹{balance.toLocaleString("en-In") ?? 0}
              </h2>
            </div>

            <div className="rounded-full bg-green-100 p-4">
              <ArrowUpRight className="h-8 w-8 text-green-600" />
            </div>
          </div>
        </div>

        {/* Recent Transactions */}
        <div className="mt-8 rounded-3xl bg-white p-8 shadow-lg">
          <h2 className="mb-6 text-2xl font-bold">
            Recent Transactions
          </h2>

        {transactionsLoading ? (
          <p className="text-center text-gray-500">
            Loading...
          </p>
        ) : transactions.length === 0 ? (
          <p className="text-center text-gray-500">
            No Transactions Found
          </p>
        ) : (
          transactions.map((transaction) => (
            <div
              key={transaction._id}
              className="flex items-center justify-between border-b py-4 last:border-none"
            >
              <div>
                <p className="font-medium">{transaction.username}</p>

                <p className="text-sm text-gray-500">
                  {new Date(transaction.createdAt).toLocaleString()}
                </p>
              </div>

              <span
                className={`font-semibold ${
                  transaction.amount > 0
                    ? "text-green-600"
                    : "text-red-500"
                }`}
              >
                -₹{Math.abs(transaction.amount)}
              </span>
            </div>
          ))
        )}
        </div>
      </div>
      <PaymentModal
        open={openPayment}
        onClose={() => setOpenPayment(false)}
        onSubmit={handlePayment}
        loading={transferLoading}
      />
    </div>
  );
}