"use client";

import {
  createContext,
  useContext,
  useState,
  ReactNode,
  Dispatch,
  SetStateAction,
} from "react";

const PricingFormStateContext = createContext<boolean | undefined>(undefined);

const PricingFormActionsContext = createContext<
  Dispatch<SetStateAction<boolean>> | undefined
>(undefined);

export const PricingFormProvider = ({ children }: { children: ReactNode }) => {
  const [pricingFormState, setPricingFormState] = useState(false);
  console.log("Provider rendered, state =", pricingFormState);
  return (
    <PricingFormStateContext.Provider value={pricingFormState}>
      <PricingFormActionsContext.Provider value={setPricingFormState}>
        {children}
      </PricingFormActionsContext.Provider>
    </PricingFormStateContext.Provider>
  );
};

export const usePricingFormState = () => {
  const context = useContext(PricingFormStateContext);
  if (context === undefined) {
    throw new Error(
      "usePricingFormState must be used within PricingFormProvider"
    );
  }
  return context;
};

export const usePricingFormActions = () => {
  const context = useContext(PricingFormActionsContext);
  if (!context) {
    throw new Error(
      "usePricingFormActions must be used within PricingFormProvider"
    );
  }
  return context;
};
