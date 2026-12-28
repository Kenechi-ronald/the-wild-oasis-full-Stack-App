// Create a single supabase client for interacting with your database

import { createClient } from "@supabase/supabase-js";

export const supabaseUrl = "https://jnuyyfzuaptcfsmfcfvs.supabase.co";

const supabaseKey =
  "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpudXl5Znp1YXB0Y2ZzbWZjZnZzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODkwNzAwNTEsImV4cCI6MjEwNDY0NjA1MX0.lOTliUBg0VCOTdTt98qoHjpQjPLETz4SiAqnhSRyETk";

const supabase = createClient(supabaseUrl, supabaseKey);

export default supabase;

// Create a single supabase client for interacting with your database
// const supabase = createClient(
//   "https://jnuyyfzuaptcfsmfcfvs.supabase.co",
//   "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImpudXl5Znp1YXB0Y2ZzbWZjZnZzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODkwNzAwNTEsImV4cCI6MjEwNDY0NjA1MX0.lOTliUBg0VCOTdTt98qoHjpQjPLETz4SiAqnhSRyETk",
// );
