import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { PaymentProvider } from "@/context/PaymentContext";
import HomeScreen from "@/components/gpay/HomeScreen";
import QRScanner from "@/components/gpay/QRScanner";
import AmountEntry from "@/components/gpay/AmountEntry";
import ProcessingScreen from "@/components/gpay/ProcessingScreen";
import SuccessScreen from "@/components/gpay/SuccessScreen";
import ManualEntry from "@/components/gpay/ManualEntry";
import NotFound from "./pages/NotFound";

const App = () => (
  <PaymentProvider>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<HomeScreen />} />
          <Route path="/scanner" element={<QRScanner />} />
          <Route path="/amount" element={<AmountEntry />} />
          <Route path="/manual" element={<ManualEntry />} />
          <Route path="/processing" element={<ProcessingScreen />} />
          <Route path="/success" element={<SuccessScreen />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </PaymentProvider>
);

export default App;
