// js/supabase-client.js
// ⚠️ Only use the ANON KEY here — never the Service Role key

const SUPABASE_URL = 'https://knfprqriqvzgzqwojdtx.supabase.com';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImtuZnBycXJpcXZ6Z3pxd29qZHR4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODA0ODQ5NTksImV4cCI6MjA5NjA2MDk1OX0.x80v_HblTtWWPKgZjPn3V-OLW1E5N0frmQ2I-1In930';

const { createClient } = supabase;
const supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

// Export for use in other files
window.supabaseClient = supabaseClient;