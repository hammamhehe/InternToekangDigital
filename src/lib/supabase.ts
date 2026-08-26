import { createClient } from '@supabase/supabase-js'

// Mengambil kunci dari file .env.local yang tadi kamu buat
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// Variabel 'supabase' ini yang akan jadi alat utama kita untuk narik dan simpan data nanti
export const supabase = createClient(supabaseUrl, supabaseKey)