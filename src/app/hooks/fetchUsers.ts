
import { supabaseAdmin } from "@/lib/supabase";

export async function FetchUser(){

    const {data, error} = await supabaseAdmin
    .from('profiles')
    .select('*')
    .order('created_at',{ascending: false})
  
    if(error){
        console.error('errir to fetch', error.message);
        return[]
    }
    return data
}