import { describe, expect, it } from "vitest";
import { parseQRData } from "./QRScanner";

describe("parseQRData", () => {
  it("reads the merchant name and VPA from a standard UPI payload", () => {
    expect(parseQRData("upi://pay?pa=shop%40upi&pn=Fresh%20Mart&am=125.50")).toEqual({
      name: "Fresh Mart", upiId: "shop@upi", amount: 125.5,
    });
  });

  it("preserves plus signs and handles mixed-case schemes", () => {
    expect(parseQRData("UPI://pay?pa=merchant%40bank&pn=R%26D+Stores")).toEqual({
      name: "R&D Stores", upiId: "merchant@bank", amount: undefined,
    });
  });

  it("does not show arbitrary numeric scanner output as a payee", () => {
    expect(parseQRData("9876543210")).toBeNull();
  });
});
