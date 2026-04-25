import { createClient } from '@supabase/supabase-js';

// Игнорируем .env переменные на случай, если там случайно прописан Secret Key
const supabaseUrl = 'https://xyvmlkpkrcifzlmetdfx.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inh5dm1sa3BrcmNpZnpsbWV0ZGZ4Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzcwOTM3MzgsImV4cCI6MjA5MjY2OTczOH0.GXFLwljkS4k3fJATSoEeuIu4h-D_KLC1Y8pKHenDwS4';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
