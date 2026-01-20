import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Photo = {
  id: string;
  title: string;
  image_url: string;
  location: string;
  date_taken: string | null;
  order_index: number;
  created_at: string;
};

export type BibleReading = {
  id: string;
  date: string;
  verse_reference: string;
  verse_text: string;
  reflection: string;
  created_at: string;
};
