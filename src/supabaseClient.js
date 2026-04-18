import { createClient } from '@supabase/supabase-js';

const supabaseUrl = "https://ihunepxvfcjwirntxpbh.supabase.co";
const supabaseKey = "sb_publishable_Tzfl2hkhrYTpDebInWmPMQ_LC9ogXVt";

export const supabase = createClient(supabaseUrl, supabaseKey);