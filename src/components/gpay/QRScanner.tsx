import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { usePayment } from "@/context/PaymentContext";
import { ArrowLeft, ImageIcon } from "lucide-react";
import { useEffect, useRef, useState, useCallback } from "react";
import { Html5Qrcode } from "html5-qrcode";

export function parseQRData(data: string): { name: string; upiId: string; amount?: number } | null {
  const value = data.trim();
  if (!value) return null;

  // UPI QR payloads use query parameters. URLSearchParams already decodes
  // percent-encoding and '+' correctly, so do not decode pn a second time.
  try {
    const upiMatch = value.match(/(?:^|\s)(?:upi:\/\/|intent:\/\/)/i);
    const upiPayload = upiMatch ? value.slice(upiMatch.index! + (upiMatch[0].startsWith(" ") ? 1 : 0)) : value;
    if (/^(?:upi:\/\/|intent:\/\/)/i.test(upiPayload)) {
      const query = upiPayload.includes("?") ? upiPayload.slice(upiPayload.indexOf("?") + 1).split("#")[0] : "";
      const params = new URLSearchParams(query.replace(/;(?=[a-z]{2}=)/gi, "&"));
      const upiId = (params.get("pa") || "").trim();
      if (!upiId || !upiId.includes("@")) return null;
      const name = (params.get("pn") || "").trim() || upiId.split("@")[0];
      const amountValue = params.get("am")?.trim();
      const amount = amountValue && /^\d+(?:\.\d+)?$/.test(amountValue) ? Number(amountValue) : undefined;
      return { name, upiId, amount };
    }
  } catch {
    return null;
  }

  // Accept a plain VPA when a scanner returns one directly; reject arbitrary
  // text/numbers instead of showing them as a merchant identity.
  if (/^[^\s@]+@[^\s@]+$/.test(value)) {
    return { name: value.split("@")[0], upiId: value };
  }
  return null;
}

const SCANNER_ID = "gpay-qr-reader";

function QRScanner() {
  const navigate = useNavigate();
  const { setPayee } = usePayment();
  const [detected, setDetected] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const scannerRef = useRef<Html5Qrcode | null>(null);
  const isRunningRef = useRef(false);
  const hasNavigatedRef = useRef(false);

  const stopScanner = useCallback(async () => {
    if (scannerRef.current && isRunningRef.current) {
      try {
        isRunningRef.current = false;
        await scannerRef.current.stop();
      } catch {
        // ignore - already stopped
      }
    }
  }, []);

  useEffect(() => {
    let mounted = true;

    const startScanner = async () => {
      try {
        const scanner = new Html5Qrcode(SCANNER_ID);
        scannerRef.current = scanner;

        await scanner.start(
          { facingMode: "environment" },
          { fps: 10, qrbox: { width: 250, height: 250 } },
          (decodedText) => {
            if (!mounted || hasNavigatedRef.current) return;
            hasNavigatedRef.current = true;
            setDetected(true);

            const parsed = parseQRData(decodedText);
            if (parsed) {
              setPayee({ name: parsed.name, upiId: parsed.upiId });
              stopScanner().then(() => {
                if (parsed.amount) {
                  navigate("/amount", { state: { prefillAmount: parsed.amount } });
                } else {
                  navigate("/amount");
                }
              });
            }
          },
          () => {} // no-op on scan failure
        );

        if (mounted) {
          isRunningRef.current = true;
        } else {
          // Component unmounted before start finished
          scanner.stop().catch(() => {});
        }
      } catch (err: any) {
        if (!mounted) return;
        setError(
          err?.message?.includes("NotAllowed")
            ? "Camera permission denied. Please allow camera access and try again."
            : "Could not start camera. Make sure you're on HTTPS and camera is available."
        );
      }
    };

    startScanner();

    return () => {
      mounted = false;
      stopScanner();
    };
  }, []);

  const handleBack = async () => {
    await stopScanner();
    navigate("/");
  };

  return (
    <div className="fixed inset-0 bg-foreground flex flex-col">
      <div className="flex items-center justify-between px-5 pt-12 pb-4 z-10">
        <motion.button
          whileTap={{ scale: 0.9 }}
          onClick={handleBack}
          className="w-10 h-10 rounded-full bg-background/10 backdrop-blur flex items-center justify-center"
        >
          <ArrowLeft className="w-5 h-5 text-primary-foreground" />
        </motion.button>
        <span className="text-primary-foreground font-medium text-base">Scan any QR code</span>
        <div className="w-10" />
      </div>

      <div className="flex-1 flex items-center justify-center relative overflow-hidden">
        {error ? (
          <div className="text-center px-8">
            <p className="text-primary-foreground/80 text-sm mb-4">{error}</p>
            <motion.button
              whileTap={{ scale: 0.96 }}
              onClick={() => navigate("/")}
              className="bg-background/10 backdrop-blur rounded-full px-6 py-3 text-primary-foreground text-sm font-medium"
            >
              Go Back
            </motion.button>
          </div>
        ) : (
          <>
            <div id={SCANNER_ID} className="w-72 h-72 rounded-2xl overflow-hidden" />
            {detected && (
              <motion.div
                initial={{ scale: 0, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="absolute inset-0 flex items-center justify-center bg-foreground/60 z-20"
              >
                <div className="w-20 h-20 rounded-full bg-success flex items-center justify-center">
                  <svg className="w-10 h-10 text-success-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                    <motion.path
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ duration: 0.4 }}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                </div>
              </motion.div>
            )}
          </>
        )}
      </div>

      <div className="pb-10 flex flex-col items-center gap-4 z-10">
        <motion.button
          whileTap={{ scale: 0.96 }}
          className="flex items-center gap-2 bg-background/10 backdrop-blur rounded-full px-5 py-3"
        >
          <ImageIcon className="w-5 h-5 text-primary-foreground" />
          <span className="text-primary-foreground text-sm font-medium">Upload QR Image</span>
        </motion.button>
      </div>
    </div>
  );
}

export default QRScanner;
