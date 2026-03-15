import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { usePayment } from "@/context/PaymentContext";
import { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { Check, Share2, ShieldCheck } from "lucide-react";

const SuccessScreen = () => {
  const navigate = useNavigate();
  const { transaction, resetPayment } = usePayment();
  const [canDismiss, setCanDismiss] = useState(false);

  useEffect(() => {
    if (!transaction) {
      navigate("/");
      return;
    }

    // Play success sound
    try {
      const audioCtx = new AudioContext();
      const playTone = (freq: number, start: number, dur: number) => {
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.frequency.value = freq;
        osc.type = "sine";
        gain.gain.setValueAtTime(0.15, audioCtx.currentTime + start);
        gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + start + dur);
        osc.start(audioCtx.currentTime + start);
        osc.stop(audioCtx.currentTime + start + dur);
      };
      // Pleasant ascending chime
      playTone(523.25, 0, 0.15);
      playTone(659.25, 0.1, 0.15);
      playTone(783.99, 0.2, 0.2);
      playTone(1046.5, 0.3, 0.3);
    } catch {
      // Audio not supported
    }

    // Confetti
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.3 },
      colors: ["#1A73E8", "#34A853", "#FBBC04", "#EA4335"],
    });

    const timer = setTimeout(() => setCanDismiss(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const handleDone = () => {
    resetPayment();
    navigate("/", { replace: true });
  };

  const handleShare = async () => {
    if (navigator.share && transaction) {
      try {
        await navigator.share({
          title: "Payment Successful",
          text: `Paid ₹${transaction.amount.toLocaleString("en-IN")} to ${transaction.payee.name}. Transaction ID: ${transaction.id}`,
        });
      } catch {
        // share cancelled
      }
    }
  };

  if (!transaction) return null;

  const time = transaction.timestamp.toLocaleTimeString("en-IN", {
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  });

  const date = transaction.timestamp.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="fixed inset-0 bg-gpay-dark flex flex-col items-center">
      {/* Checkmark */}
      <div className="flex-1 flex flex-col items-center justify-center">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.1 }}
          className="w-24 h-24 rounded-full bg-primary flex items-center justify-center mb-10"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.3, type: "spring" }}
          >
            <Check className="w-12 h-12 text-gpay-dark-text" strokeWidth={3} />
          </motion.div>
        </motion.div>

        {/* Amount */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="text-gpay-dark-text text-4xl font-bold tabular-nums mb-6"
        >
          ₹{transaction.amount.toLocaleString("en-IN", { minimumFractionDigits: 2 })}
        </motion.p>

        {/* Paid to */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.55 }}
          className="flex flex-col items-center gap-2"
        >
          <p className="text-gpay-dark-muted text-sm">Paid to</p>
          <p className="text-gpay-dark-text text-xl font-semibold">{transaction.payee.name}</p>
          
          {/* Banking name with verified badge */}
          <div className="flex items-center gap-1.5 mt-1">
            <ShieldCheck className="w-4 h-4 text-success" />
            <span className="text-gpay-dark-muted text-sm">
              Banking name: {transaction.payee.name}
            </span>
          </div>

          {/* Date & time */}
          <p className="text-gpay-dark-muted text-sm mt-1">
            {date}, {time}
          </p>
        </motion.div>
      </div>

      {/* UPI Logo */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.8 }}
        className="flex flex-col items-center gap-1 mb-6"
      >
        <span className="text-gpay-dark-muted text-[10px] uppercase tracking-widest">Powered by</span>
        <span className="text-gpay-dark-text font-bold text-lg tracking-wide">UPI</span>
      </motion.div>

      {/* Bottom Buttons */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: canDismiss ? 1 : 0, y: canDismiss ? 0 : 20 }}
        transition={{ duration: 0.3 }}
        className="flex gap-3 px-5 pb-8 w-full"
      >
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={handleShare}
          disabled={!canDismiss}
          className="flex-1 h-12 rounded-full border border-gpay-dark-border flex items-center justify-center gap-2"
        >
          <Share2 className="w-4 h-4 text-gpay-dark-muted" />
          <span className="text-gpay-dark-muted font-medium text-sm">Share screenshot</span>
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={handleDone}
          disabled={!canDismiss}
          className="flex-1 h-12 rounded-full bg-gpay-dark-surface flex items-center justify-center"
        >
          <span className="text-primary font-semibold text-sm">Done</span>
        </motion.button>
      </motion.div>
    </div>
  );
};

export default SuccessScreen;
