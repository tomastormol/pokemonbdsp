import { createClient } from "@supabase/supabase-js";

// Datos públicos del proyecto: la clave "publishable" está pensada para ir en la web.
// La seguridad la ponen las reglas (RLS) de la tabla: cada usuario solo ve sus propias rachas.
const SUPABASE_URL = "https://ekgholrhyqenrkmwuxqe.supabase.co";
const SUPABASE_KEY = "sb_publishable_OEO6Y_4DpNKg6HbTv65XIQ_46mQFNmG";

export const supabase = createClient(SUPABASE_URL, SUPABASE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
    flowType: "implicit",
  },
});
