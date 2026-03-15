import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { usePayment } from "@/context/PaymentContext";
import { ArrowLeft, User } from "lucide-react";
import { useState } from "react";

const ManualEntry = () => {
  const navigate = useNavigate();
  const { setPayee } = usePayment();
  const [upiId, setUpiId] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [mode, setMode] = useState<"upi" | "phone">("upi");

  const isValid = mode === "upi" 
    ? upiId.includes("@") && upiId.length > 3
    : phone.length === 10;

  const handleProceed = () => {
    if (!isValid) return;
    if (mode === "upi") {
      setPayee({ 
        name: name.trim() || upiId.split("@")[0], 
        upiId: upiId.trim() 
      });
    } else {
      setPayee({ 
        name: name.trim() || phone, 
        upiId: `${phone}@upi` 
      });
    }
    navigate("/amount");
  };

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
        <h1 className="text-lg font-semibold text-foreground">Pay manually</h1>
      </div>

      {/* Mode Toggle */}
      <div className="px-5 mb-6">
        <div className="flex bg-muted rounded-full p-1">
          <button
            onClick={() => setMode("upi")}
            className={`flex-1 py-2.5 rounded-full text-sm font-medium transition-all ${
              mode === "upi" 
                ? "bg-background text-foreground shadow-sm" 
                : "text-muted-foreground"
            }`}
          >
            UPI ID
          </button>
          <button
            onClick={() => setMode("phone")}
            className={`flex-1 py-2.5 rounded-full text-sm font-medium transition-all ${
              mode === "phone" 
                ? "bg-background text-foreground shadow-sm" 
                : "text-muted-foreground"
            }`}
          >
            Phone Number
          </button>
        </div>
      </div>

      {/* Avatar */}
      <div className="flex justify-center mb-8">
        <div className="w-16 h-16 rounded-full bg-secondary flex items-center justify-center">
          <User className="w-8 h-8 text-secondary-foreground" />
        </div>
      </div>

      {/* Form */}
      <div className="px-5 flex flex-col gap-4">
        {mode === "upi" ? (
          <div>
            <label className="text-sm text-muted-foreground mb-1.5 block">UPI ID</label>
            <input
              type="text"
              value={upiId}
              onChange={(e) => setUpiId(e.target.value)}
              placeholder="example@upi"
              className="w-full bg-muted rounded-2xl px-4 py-3.5 text-foreground outline-none text-base placeholder:text-muted-foreground/40 focus:ring-2 focus:ring-primary/30 transition-all"
            />
          </div>
        ) : (
          <div>
            <label className="text-sm text-muted-foreground mb-1.5 block">Phone Number</label>
            <div className="flex items-center bg-muted rounded-2xl px-4 py-3.5 gap-2 focus-within:ring-2 focus-within:ring-primary/30 transition-all">
              <span className="text-muted-foreground text-base">+91</span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                placeholder="Enter phone number"
                className="flex-1 bg-transparent text-foreground outline-none text-base placeholder:text-muted-foreground/40 tabular-nums"
              />
            </div>
          </div>
        )}

        <div>
          <label className="text-sm text-muted-foreground mb-1.5 block">Name (optional)</label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Recipient name"
            className="w-full bg-muted rounded-2xl px-4 py-3.5 text-foreground outline-none text-base placeholder:text-muted-foreground/40 focus:ring-2 focus:ring-primary/30 transition-all"
          />
        </div>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Proceed Button */}
      <div className="px-5 pb-8">
        <motion.button
          whileTap={{ scale: 0.96 }}
          onClick={handleProceed}
          disabled={!isValid}
          className="w-full h-14 rounded-full bg-primary flex items-center justify-center shadow-lg shadow-primary/25 disabled:opacity-40 disabled:shadow-none transition-opacity"
        >
          <span className="text-primary-foreground font-semibold text-base">Proceed to Pay</span>
        </motion.button>
      </div>
    </motion.div>
  );
};

export default ManualEntry;
