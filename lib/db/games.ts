import { supabase } from "../supabase";

export const getGames = async () => {
  const { data, error } = await supabase.from("Game").select("*");
  if (error) throw error;
  return data;
};
