import { useNavigate, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import { usePayment } from "@/context/PaymentContext";
import { useEffect } from "react";

const ProcessingScreen = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { payee, setTransaction } = usePayment();
  const { amount } = (location.state as { amount: number; note: string }) || { amount: 0 };

  useEffect(() => {
    if (!payee || !amount) {
      navigate("/");
      return;
    }

    const timer = setTimeout(() => {
      const txnId = "CRC" + Math.random().toString().slice(2, 11);
      setTransaction({
        id: txnId,
        amount,
        payee,
        timestamp: new Date(),
      });
      navigate("/success", { replace: true });
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="fixed inset-0 bg-gpay-dark flex flex-col items-center justify-center">
      {/* Rupee badge with sparkle */}
      <div className="relative mb-10">
        {/* Outer glow ring */}
        <motion.div
          className="absolute -inset-4 rounded-full bg-primary/10"
          animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0, 0.3] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        />
        
        {/* Badge shape */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 15 }}
          className="relative w-20 h-20"
        >
          {/* Cloud/badge background */}
          <svg viewBox="0 0 80 80" className="w-20 h-20">
            <path
              d="M40 4C44.8 4 49.2 6.4 52 10.4C55.6 7.2 60.8 6.4 65.2 8.8C69.6 11.2 72 16 71.2 20.8C75.6 22 79.2 25.6 80 30C80.8 34.4 78.8 38.8 75.2 41.2C77.2 45.2 76.8 50 74 53.6C71.2 57.2 66.8 58.8 62.4 58C61.6 62.4 58.4 66 54 67.6C49.6 69.2 44.8 68 41.2 65.2C38 68.8 33.2 70.4 28.8 69.2C24.4 68 21.2 64.4 20 60C15.6 60.4 11.2 58.4 8.8 54.8C6.4 51.2 6.4 46.4 8.8 42.8C5.2 40.4 3.2 36 4 31.6C4.8 27.2 8 23.6 12.4 22.4C11.6 18 13.6 13.2 17.2 10.8C20.8 8.4 25.6 8.4 29.2 10.8C31.6 6.4 35.6 4 40 4Z"
              fill="hsl(var(--muted-foreground) / 0.3)"
            />
          </svg>
          
          {/* Rupee symbol */}
          <div className="absolute inset-0 flex items-center justify-center">
            <span className="text-primary text-3xl font-bold">₹</span>
          </div>
        </motion.div>

        {/* Sparkles */}
        <motion.div
          className="absolute -top-2 -left-3 text-primary"
          animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: 0.3 }}
        >
          ✦
        </motion.div>
        <motion.div
          className="absolute -top-4 left-2 text-primary text-xs"
          animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity, delay: 0.8 }}
        >
          ✦
        </motion.div>
      </div>

      {/* Text */}
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="text-gpay-dark-muted text-sm mb-2"
      >
        Paying ₹{amount?.toLocaleString("en-IN")} securely to
      </motion.p>
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
        className="text-gpay-dark-text text-xl font-semibold"
      >
        {payee?.name}
      </motion.p>
    </div>
  );
};

export default ProcessingScreen;
