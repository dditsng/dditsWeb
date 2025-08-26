"use client";

import { createContext, useState, ReactNode } from "react";

export interface Quote {
  name: string;
  email: string;
  phone: string;
  service: string;
  message: string;
}

interface QuoteContextType {
  quotes: Quote[];
  addQuote: (quote: Quote) => void;
}

export const QuoteContext = createContext<QuoteContextType>({
  quotes: [],
  addQuote: () => {},
});

export function QuoteProvider({ children }: { children: ReactNode }) {
  const [quotes, setQuotes] = useState<Quote[]>([]);

  const addQuote = (quote: Quote) => {
    setQuotes((prevQuotes) => [...prevQuotes, quote]);
  };

  return (
    <QuoteContext.Provider value={{ quotes, addQuote }}>
      {children}
    </QuoteContext.Provider>
  );
}
