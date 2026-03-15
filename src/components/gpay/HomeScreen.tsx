import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { usePayment } from "@/context/PaymentContext";
import { Search, QrCode, Send, Building2, Smartphone, Home, IndianRupee } from "lucide-react";

const CONTACTS = [
  { name: "Jaya", initial: "J", bgColor: "#0066CC" },
  { name: "Ansari Kh...", initial: "A", bgColor: "#00AA99" },
  { name: "Raman", initial: "R", bgColor: "#FF6B35", image: "👨‍💼" },
  { name: "Kishoore", initial: "K", bgColor: "#FF6B35" },
  { name: "Eshan", initial: "E", bgColor: "#8B5A3C" },
  { name: "Devanti K...", initial: "D", bgColor: "#00AA99" },
  { name: "Yaathra", initial: "Y", bgColor: "#AA6655", image: "👩‍🦱" },
  { name: "More", initial: "+", bgColor: "#555555" },
];

const HomeScreen = () => {
  const navigate = useNavigate();
  const { setPayee } = usePayment();

  const handleContact = (c: typeof CONTACTS[0]) => {
    setPayee({ name: c.name, upiId: c.name.toLowerCase() + "@upi" });
    navigate("/amount");
  };

  return (
    <div className="flex flex-col min-h-screen bg-black text-white pb-24">
      {/* Header with Search Bar and Avatar */}
      <div className="px-5 pt-4 pb-5">
        <div className="flex items-center gap-4">
          <div className="flex-1 flex items-center gap-3 bg-[#1c1c1c] rounded-full px-5 py-3.5 h-14">
            <Search className="w-5 h-5 text-gray-500" />
            <span className="text-base text-gray-500 flex-1">Pay friends and merchants</span>
          </div>
          <motion.div 
            whileTap={{ scale: 0.95 }}
            className="w-12 h-12 rounded-full bg-teal-500 flex items-center justify-center font-bold text-lg text-white flex-shrink-0 cursor-pointer"
          >
            J
          </motion.div>
        </div>
      </div>

      {/* Promotional Banner */}
      <div className="mx-5 rounded-3xl bg-gradient-to-br from-blue-950 via-blue-900 to-black overflow-hidden mb-7 p-6 relative">
        <div className="flex justify-between items-start gap-4">
          <div className="flex-1 pt-1">
            <h3 className="text-2xl font-bold text-white mb-2">No Fee on Recharges</h3>
            <p className="text-sm text-gray-300 mb-5 leading-relaxed">
              Enjoy no platform fee on recharges<br/>for this month
            </p>
            <motion.button 
              whileTap={{ scale: 0.98 }}
              className="text-cyan-400 text-base font-semibold flex items-center gap-2 active:opacity-75"
            >
              Recharge now <span className="text-xl">→</span>
            </motion.button>
          </div>
          <div className="w-24 h-24 rounded-2xl bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center text-4xl flex-shrink-0">
            ⚡
          </div>
        </div>
      </div>

      {/* Action Buttons Grid */}
      <div className="px-5 mb-7">
        <div className="grid grid-cols-4 gap-2.5">
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => navigate("/scanner")}
            className="flex flex-col items-center justify-center gap-3 bg-blue-700 hover:bg-blue-800 rounded-3xl py-5 px-1 active:scale-95 transition-transform"
          >
            <QrCode className="w-7 h-7 text-white" />
            <span className="text-white font-semibold text-xs text-center leading-tight">Scan any<br/>QR code</span>
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.92 }}
            onClick={() => navigate("/manual")}
            className="flex flex-col items-center justify-center gap-3 bg-blue-700 hover:bg-blue-800 rounded-3xl py-5 px-1 active:scale-95 transition-transform"
          >
            <Send className="w-7 h-7 text-white" />
            <span className="text-white font-semibold text-xs text-center leading-tight">Pay<br/>anyone</span>
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.92 }}
            className="flex flex-col items-center justify-center gap-3 bg-blue-700 hover:bg-blue-800 rounded-3xl py-5 px-1 active:scale-95 transition-transform"
          >
            <Building2 className="w-7 h-7 text-white" />
            <span className="text-white font-semibold text-xs text-center leading-tight">Bank<br/>transfer</span>
          </motion.button>
          <motion.button
            whileTap={{ scale: 0.92 }}
            className="flex flex-col items-center justify-center gap-3 bg-blue-700 hover:bg-blue-800 rounded-3xl py-5 px-1 active:scale-95 transition-transform"
          >
            <Smartphone className="w-7 h-7 text-white" />
            <span className="text-white font-semibold text-xs text-center leading-tight">Mobile<br/>recharge</span>
          </motion.button>
        </div>
      </div>

      {/* Feature Pills */}
      <div className="px-5 mb-8 flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
        <motion.button 
          whileTap={{ scale: 0.96 }}
          className="flex-shrink-0 flex items-center gap-3 bg-[#1f1f1f] hover:bg-[#2a2a2a] rounded-full px-5 py-3.5 text-sm active:opacity-75 transition-colors"
        >
          <span className="text-lg">🚀</span>
          <div className="text-left">
            <p className="text-sm font-semibold text-white leading-tight">UPI Lite</p>
            <p className="text-xs text-gray-400">Activate</p>
          </div>
        </motion.button>
        <motion.button 
          whileTap={{ scale: 0.96 }}
          className="flex-shrink-0 flex items-center gap-3 bg-[#1f1f1f] hover:bg-[#2a2a2a] rounded-full px-5 py-3.5 text-sm active:opacity-75 transition-colors"
        >
          <span className="text-lg">🏆</span>
          <div className="text-left">
            <p className="text-sm font-semibold text-white leading-tight">Rewards</p>
            <p className="text-xs text-gray-400">New</p>
          </div>
        </motion.button>
        <motion.button 
          whileTap={{ scale: 0.96 }}
          className="flex-shrink-0 flex items-center gap-3 bg-[#1f1f1f] hover:bg-[#2a2a2a] rounded-full px-5 py-3.5 text-sm active:opacity-75 transition-colors"
        >
          <span className="text-lg">📊</span>
          <div className="text-left">
            <p className="text-sm font-semibold text-white leading-tight">UPI ID</p>
            <p className="text-xs text-gray-400">jayac...</p>
          </div>
        </motion.button>
      </div>

      {/* People Section */}
      <div className="px-5 mb-8">
        <h2 className="text-base font-semibold text-gray-300 mb-4">People</h2>
        <div className="grid grid-cols-4 gap-4">
          {CONTACTS.map((c, idx) => (
            <motion.button
              key={idx}
              whileTap={{ scale: 0.92 }}
              onClick={() => handleContact(c)}
              className="flex flex-col items-center gap-3 active:opacity-75 transition-opacity"
            >
              <div 
                className="w-16 h-16 rounded-full flex items-center justify-center font-bold text-2xl text-white shadow-lg"
                style={{ 
                  backgroundColor: c.bgColor,
                }}
              >
                {c.image || c.initial}
              </div>
              <span className="text-xs text-gray-400 text-center leading-tight w-full px-1 font-medium">
                {c.name}
              </span>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#0f0f0f] border-t border-gray-900 flex justify-around items-center h-20 px-4">
        <motion.button 
          whileTap={{ scale: 0.95 }}
          className="flex flex-col items-center justify-center gap-2 flex-1 text-blue-500 active:opacity-75"
        >
          <Home className="w-6 h-6" />
          <span className="text-xs font-semibold">Home</span>
        </motion.button>
        <motion.button 
          whileTap={{ scale: 0.95 }}
          className="flex flex-col items-center justify-center gap-2 flex-1 text-gray-500 hover:text-gray-300 active:opacity-75 transition-colors"
        >
          <IndianRupee className="w-6 h-6" />
          <span className="text-xs font-semibold">Money</span>
        </motion.button>
        <motion.button 
          whileTap={{ scale: 0.95 }}
          className="flex flex-col items-center justify-center gap-2 flex-1 text-gray-500 hover:text-gray-300 active:opacity-75 transition-colors"
        >
          <motion.div className="w-6 h-6 rounded-full bg-teal-500 text-white flex items-center justify-center text-xs font-bold">
            J
          </motion.div>
          <span className="text-xs font-semibold">You</span>
        </motion.button>
      </div>
    </div>
  );
};

export default HomeScreen;
