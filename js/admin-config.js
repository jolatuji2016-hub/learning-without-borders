
// =====================================
// LEARNING WITHOUT BORDERS
// SHARED SUPABASE CONFIGURATION
// =====================================

const SUPABASE_URL = "https://yzhqnlvhioocjumebbnb.supabase.co";

const SUPABASE_KEY = "sb_publishable_fOLujlfzlMpfjQoHpmpcaQ_S1rKCt8e";

const supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_KEY
);
