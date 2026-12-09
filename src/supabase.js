import { createClient } from '@supabase/supabase-js';

// Use the exact Project URL from Supabase (without /rest/v1).
const supabaseUrl = 'https://njuzarqposrtlccryuwx.supabase.co';
const supabasePublishableKey = 'sb_publishable_wnEJevHMB5mtgz9_0_ywMw_Q39JhNBk';

export const supabase = createClient(supabaseUrl, supabasePublishableKey);
