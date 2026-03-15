import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { usePayment } from "@/context/PaymentContext";
import { ArrowLeft } from "lucide-react";
import { useState, useRef, useEffect } from "react";

const AmountEntry = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { payee } = usePayment();
  const prefill = (location.state as { prefillAmount?: number })?.prefillAmount;
  const [amount, setAmount] = useState(prefill ? String(prefill) : "");
  const [note, setNote] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!payee) {
      navigate("/");
      return;
    }
    inputRef.current?.focus();
  }, [payee, navigate]);

  const handlePay = () => {
    if (!amount || Number(amount) <= 0) return;
    navigate("/processing", { state: { amount: Number(amount), note } });
  };

  if (!payee) return null;

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
      className="flex flex-col min-h-screen bg-background"
    >
      {/* Header */}
      <div className="flex items-center gap-3 px-5 pt-12 pb-6">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={() => navigate("/")}
          className="w-10 h-10 rounded-full bg-muted flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </motion.button>
      </div>

      {/* Payee info */}
      <div className="flex flex-col items-center gap-3 mb-10">
        <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
          <span className="text-secondary-foreground font-bold text-2xl">
            {payee.name.charAt(0)}
          </span>
        </div>
        <div className="text-center">
          <h1 className="text-xl font-semibold text-foreground">Paying {payee.name}</h1>
          <p className="text-sm text-muted-foreground mt-1">{payee.upiId}</p>
        </div>
      </div>

      {/* Amount Input */}
      <div className="flex-1 flex flex-col items-center px-5">
        <div className="flex items-baseline gap-1 mb-8">
          <span className="text-3xl font-bold text-foreground">₹</span>
          <input
            ref={inputRef}
            type="number"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder="0"
            className="text-5xl font-bold text-foreground bg-transparent outline-none w-48 text-center tabular-nums placeholder:text-muted-foreground/30"
          />
        </div>

        {/* Note */}
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Add a note"
          className="text-sm text-center text-muted-foreground bg-muted rounded-full px-5 py-3 outline-none w-48 placeholder:text-muted-foreground/50"
        />
      </div>

      {/* Pay Button */}
      <div className="px-5 pb-8">
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={handlePay}
          disabled={!amount || Number(amount) <= 0}
          className="w-full h-14 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/25 disabled:opacity-40 disabled:shadow-none transition-opacity"
        >
          <span className="text-primary-foreground font-semibold text-base">
            Pay ₹{amount ? Number(amount).toLocaleString("en-IN") : "0"}
          </span>
        </motion.button>
      </div>
    </motion.div>
  );
};

export default AmountEntry;
