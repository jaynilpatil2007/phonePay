import { X } from "lucide-react";
import { useState } from "react";

interface PaymentModalProps {
  open: boolean;
  onClose: () => void;
  onSubmit: (username: string, amount: number) => void;
  loading?: boolean;
}

export default function PaymentModal({
  open,
  onClose,
  onSubmit,
  loading = false,
}: PaymentModalProps) {
    const [formData, setFormData] = useState({ username: "", amount: 0 });

  if (!open) return null;

  const handleSubmit = () => {
    if (!formData.username.trim()) return;
    if (formData.amount <= 0) return;

    onSubmit(
        formData.username,
        formData.amount,
    );

    setFormData({ 
        username: "",
        amount: 0,
    })

    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="w-[90%] max-w-md rounded-3xl bg-white p-8 shadow-2xl animate-in fade-in zoom-in duration-200">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-purple-700">
            Make Payment
          </h2>

          <button onClick={onClose}>
            <X />
          </button>
        </div>

        <div className="space-y-5">
          <input
            type="text"
            placeholder="Recipient Username"
            value={formData.username}
            onChange={(e) => setFormData({...formData, username: e.target.value})}
            className="w-full rounded-xl border p-3 outline-none focus:border-purple-600"
          />

          <input
            type="number"
            placeholder="Amount"
            value={formData.amount}
            onChange={(e) => setFormData({...formData, amount: e.target.valueAsNumber})}
            className="w-full rounded-xl border p-3 outline-none focus:border-purple-600"
          />

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full rounded-xl bg-purple-700 py-3 font-semibold text-white transition hover:bg-purple-800 disabled:opacity-50"
          >
            {loading ? "Processing..." : "Pay Now"}
          </button>
        </div>
      </div>
    </div>
  );
}