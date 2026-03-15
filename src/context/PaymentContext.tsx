import React, { createContext, useContext, useState, ReactNode } from "react";

interface PayeeInfo {
  name: string;
  upiId: string;
  avatar?: string;
}

interface TransactionInfo {
  id: string;
  amount: number;
  payee: PayeeInfo;
  timestamp: Date;
}

interface PaymentContextType {
  payee: PayeeInfo | null;
  setPayee: (p: PayeeInfo | null) => void;
  transaction: TransactionInfo | null;
  setTransaction: (t: TransactionInfo | null) => void;
  resetPayment: () => void;
}

const PaymentContext = createContext<PaymentContextType | undefined>(undefined);

export const PaymentProvider = ({ children }: { children: ReactNode }) => {
  const [payee, setPayee] = useState<PayeeInfo | null>(null);
  const [transaction, setTransaction] = useState<TransactionInfo | null>(null);

  const resetPayment = () => {
    setPayee(null);
    setTransaction(null);
  };

  return (
    <PaymentContext.Provider value={{ payee, setPayee, transaction, setTransaction, resetPayment }}>
      {children}
    </PaymentContext.Provider>
  );
};

export const usePayment = () => {
  const ctx = useContext(PaymentContext);
  if (!ctx) throw new Error("usePayment must be used within PaymentProvider");
  return ctx;
};
