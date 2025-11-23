// Type definitions for Worldpay Checkout SDK
declare global {
  interface Window {
    Worldpay: {
      checkout: {
        init: (
          config: {
            id: string;
            form: string;
            fields: {
              pan: { selector: string };
              expiry: { selector: string };
              cvv: { selector: string };
            };
            styles: Record<string, Record<string, string>>;
            enablePanFormatting: boolean;
          },
          callback: (error: Error | null, checkout: WorldpayCheckout | null) => void
        ) => void;
      };
    };
  }
}

export interface WorldpayCheckout {
  generateSessionState: (callback: (error: Error | null, session: string | null) => void) => void;
  clearForm: (callback: () => void) => void;
  remove: () => void;
}

