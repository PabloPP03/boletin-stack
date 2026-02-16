const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_DEFAULT_KEY;
import { createClient } from '@supabase/supabase-js';
const supabase = createClient(supabaseUrl, supabaseKey);

export async function GET(request) {
    const {searchParams} = new URL(request.url);
    const id = searchParams.get('id');



    const {data: body, error} = await supabase.from("libros").select("*").eq("id",id).single();
    return new Response(JSON.stringify(body),{status: 200});
}



