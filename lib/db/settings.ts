import { supabase } from "../supabase";

export const getSettings = async () => {
    const { data, error } = await supabase.from("Setting").select("*").single();
    if (error) throw error;
    return data;
};
