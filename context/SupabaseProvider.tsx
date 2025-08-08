import { Session } from "@supabase/supabase-js";
import React, { createContext, useContext, useEffect, useState } from "react";
import { getGames } from "../lib/db/games";
import { getPaymentMethods } from "../lib/db/payment_methods";
import { getSettings } from "../lib/db/settings";
import { getVariants } from "../lib/db/variants";
import { supabase } from "../lib/supabase";

import type { Games, PaymentMethod, Settings, Variant } from "../types/types";

// Define the context type
type SupabaseContextType = {
  session: Session | null;
  loading: boolean;
  games: Games[];
  variants: Variant[];
  paymentMethods: PaymentMethod[];
  settings: Settings;
  init: () => Promise<void>;
};

// Create the context
const SupabaseContext = createContext<SupabaseContextType>({
  session: null,
  loading: true,
  games: [],
  variants: [],
  paymentMethods: [],
  settings: {} as Settings,
  init: async () => {},
});

// Create a provider component
export function SupabaseProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null>(null);
  const [loading, setLoading] = useState(true);
  const [games, setGames] = useState<Games[]>([]);
  const [variants, setVariants] = useState<Variant[]>([]);
  const [paymentMethods, setPaymentMethods] = useState<PaymentMethod[]>([]);
  const [settings, setSettings] = useState<Settings>({} as Settings);

  const init = async () => {
    const games = await getGames();
    const variants = await getVariants();
    const paymentMethods = await getPaymentMethods();
    const settings = await getSettings();
    setGames(games);
    setVariants(variants);
    setPaymentMethods(paymentMethods);
    setSettings(settings);
    setLoading(false);
  };

  useEffect(() => {
    // // Get the current session
    // supabase.auth.getSession().then(({ data: { session } }) => {
    //   setSession(session);
    //   setLoading(false);
    // });

    // // Listen for auth changes
    // const {
    //   data: { subscription },
    // } = supabase.auth.onAuthStateChange((_event, session) => {
    //   setSession(session);
    //   setLoading(false);
    // });

    // return () => {
    //   subscription.unsubscribe();
    // };
  }, []);

  return (
    <SupabaseContext.Provider
      value={{
        session,
        loading,
        games,
        variants,
        paymentMethods,
        settings,
        init,
      }}
    >
      {children}
    </SupabaseContext.Provider>
  );
}

// Create a hook to use the context
export function useSupabase() {
  return useContext(SupabaseContext);
}

// Export the supabase client directly for direct API access
export { supabase };

