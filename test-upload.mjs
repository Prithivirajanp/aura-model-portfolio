import { createClient } from '@supabase/supabase-js';
import * as dotenv from 'dotenv';
dotenv.config();

const supabase = createClient(process.env.VITE_SUPABASE_URL, process.env.VITE_SUPABASE_ANON_KEY);

async function test() {
    console.log("Signing in...");
    // I don't have the user's password, so I can't test authenticated insert if it requires it.
    // Let's just test a public select to see if the bucket exists.

    const { data, error } = await supabase.storage.from('portfolio-images').list();
    if (error) {
        console.error("List Error:", error.message);
    } else {
        console.log("Bucket read success, files:", data.map(d => d.name));
    }
}

test();
