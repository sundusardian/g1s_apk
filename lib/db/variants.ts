import { supabase } from "../supabase";

export const getVariants = async () => {
    const { data, error } = await supabase.from("Variant").select("*");
    if (error) throw error;
    return data;
};
