import "server-only";
import { createClient } from "@supabase/supabase-js";

const SUPABASE_URL = process.env.SUPABASE_URL;
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY;

if (!SUPABASE_URL || !SUPABASE_ANON_KEY) {
  throw new Error(
    "Faltan SUPABASE_URL o SUPABASE_ANON_KEY en el .env. Copia .env.example a .env y rellena las claves.",
  );
}

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
