import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://njuzarqpostrlccryuwx.supabase.co';
const supabasePublishableKey = 'sb_publishable_wnEJevHMB5mtgz9_0_ywMw_Q39JhNBk';

export const supabase = createClient(supabaseUrl, supabasePublishableKey);
