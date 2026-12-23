const SUPABASE_URL = 'https://acyzklufizccordbzdwv.supabase.co';
const SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_Tsw5lQ0LS00oTZTcn7XLTA_mD-Qt9B2';

window.supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
);
