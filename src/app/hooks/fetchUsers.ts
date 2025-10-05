
import { supabaseAdmin } from "@/lib/supabase";

export async function FetchUser(){
    const {data, error} = await supabaseAdmin.auth.admin.listUsers();



    if(error){
        console.error('errir to fetch', error.message);
        return[]
    }
    return data.users
}