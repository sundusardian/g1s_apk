import { supabase } from "../supabase";

export const getPaymentMethods = async () => {
    const { data, error } = await supabase.from("PaymentMethod").select("*");
    if (error) throw error;
    return data;
};