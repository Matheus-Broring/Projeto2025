import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://iygsnlrrboefxtzsheod.supabase.co'; // URL do Supabase
const supabaseKey = 'YOUR_SUPABASE_KEY'; // Sua chave de API do Supabase
const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;
